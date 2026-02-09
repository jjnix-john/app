from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, UploadFile, File
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt
from emergentintegrations.llm.chat import LlmChat, UserMessage
import base64

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
JWT_EXPIRATION_HOURS = int(os.environ.get('JWT_EXPIRATION_HOURS', 168))

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# ============ MODELS ============

class UserBase(BaseModel):
    email: EmailStr
    name: str
    phone: Optional[str] = None
    role: str = "renter"  # admin or renter

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    phone: Optional[str]
    role: str
    created_at: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class PigBase(BaseModel):
    name: str
    breed: str
    age_months: int
    weight_kg: float
    health_status: str
    description: Optional[str] = None
    status: str = "available"  # available, rented, unavailable

class PigCreate(PigBase):
    pass

class Pig(PigBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    photos: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class MessageBase(BaseModel):
    conversation_id: str
    message: str

class Message(MessageBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sender_id: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    read: bool = False

class Conversation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    pig_id: str
    participants: List[str]
    last_message: Optional[str] = None
    last_message_time: Optional[datetime] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ConversationCreate(BaseModel):
    pig_id: str
    admin_id: str

class RentalBase(BaseModel):
    pig_id: str
    notes: Optional[str] = None

class Rental(RentalBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    renter_id: str
    start_date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "active"  # active, completed
    contract_accepted: bool = False
    piglets_produced: int = 0

class AIChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None

class AIChatResponse(BaseModel):
    response: str
    session_id: str

class AIMonitorRequest(BaseModel):
    pig_id: str

# ============ UTILITIES ============

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

async def get_admin_user(current_user: dict = Depends(get_current_user)) -> dict:
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

# ============ BASIC ROUTES ============

@api_router.get("/")
async def root():
    return {"message": "Whenjiz Piggery API", "status": "running"}

# ============ AUTH ROUTES ============

@api_router.post("/auth/register", response_model=Token)
async def register(user_create: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_create.email}, {"_id": 0})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_dict = user_create.model_dump()
    password = user_dict.pop("password")
    user_dict["password_hash"] = hash_password(password)
    
    user_obj = User(**user_dict)
    doc = user_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.users.insert_one(doc)
    
    # Create token
    access_token = create_access_token(data={"sub": user_obj.id})
    
    user_response = UserResponse(
        id=user_obj.id,
        email=user_obj.email,
        name=user_obj.name,
        phone=user_obj.phone,
        role=user_obj.role,
        created_at=user_obj.created_at.isoformat()
    )
    
    return Token(access_token=access_token, token_type="bearer", user=user_response)

@api_router.post("/auth/login", response_model=Token)
async def login(user_login: UserLogin):
    user = await db.users.find_one({"email": user_login.email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(user_login.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(data={"sub": user["id"]})
    
    user_response = UserResponse(
        id=user["id"],
        email=user["email"],
        name=user["name"],
        phone=user.get("phone"),
        role=user["role"],
        created_at=user["created_at"]
    )
    
    return Token(access_token=access_token, token_type="bearer", user=user_response)

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(
        id=current_user["id"],
        email=current_user["email"],
        name=current_user["name"],
        phone=current_user.get("phone"),
        role=current_user["role"],
        created_at=current_user["created_at"]
    )

# ============ PIG ROUTES ============

@api_router.post("/pigs", response_model=Pig)
async def create_pig(pig_create: PigCreate, current_user: dict = Depends(get_admin_user)):
    pig_obj = Pig(**pig_create.model_dump())
    doc = pig_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    
    await db.pigs.insert_one(doc)
    return pig_obj

@api_router.get("/pigs", response_model=List[Pig])
async def get_pigs(status: Optional[str] = None):
    query = {}
    if status:
        query["status"] = status
    
    pigs = await db.pigs.find(query, {"_id": 0}).to_list(1000)
    
    for pig in pigs:
        if isinstance(pig['created_at'], str):
            pig['created_at'] = datetime.fromisoformat(pig['created_at'])
        if isinstance(pig['updated_at'], str):
            pig['updated_at'] = datetime.fromisoformat(pig['updated_at'])
    
    return pigs

@api_router.get("/pigs/{pig_id}", response_model=Pig)
async def get_pig(pig_id: str):
    pig = await db.pigs.find_one({"id": pig_id}, {"_id": 0})
    if not pig:
        raise HTTPException(status_code=404, detail="Pig not found")
    
    if isinstance(pig['created_at'], str):
        pig['created_at'] = datetime.fromisoformat(pig['created_at'])
    if isinstance(pig['updated_at'], str):
        pig['updated_at'] = datetime.fromisoformat(pig['updated_at'])
    
    return pig

@api_router.put("/pigs/{pig_id}", response_model=Pig)
async def update_pig(pig_id: str, pig_update: PigCreate, current_user: dict = Depends(get_admin_user)):
    existing_pig = await db.pigs.find_one({"id": pig_id}, {"_id": 0})
    if not existing_pig:
        raise HTTPException(status_code=404, detail="Pig not found")
    
    update_data = pig_update.model_dump()
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    await db.pigs.update_one({"id": pig_id}, {"$set": update_data})
    
    updated_pig = await db.pigs.find_one({"id": pig_id}, {"_id": 0})
    if isinstance(updated_pig['created_at'], str):
        updated_pig['created_at'] = datetime.fromisoformat(updated_pig['created_at'])
    if isinstance(updated_pig['updated_at'], str):
        updated_pig['updated_at'] = datetime.fromisoformat(updated_pig['updated_at'])
    
    return updated_pig

@api_router.delete("/pigs/{pig_id}")
async def delete_pig(pig_id: str, current_user: dict = Depends(get_admin_user)):
    result = await db.pigs.delete_one({"id": pig_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Pig not found")
    return {"message": "Pig deleted successfully"}

@api_router.post("/pigs/{pig_id}/photos")
async def upload_pig_photo(pig_id: str, photo: UploadFile = File(...), current_user: dict = Depends(get_admin_user)):
    pig = await db.pigs.find_one({"id": pig_id}, {"_id": 0})
    if not pig:
        raise HTTPException(status_code=404, detail="Pig not found")
    
    # Read and encode photo
    contents = await photo.read()
    encoded = base64.b64encode(contents).decode('utf-8')
    photo_url = f"data:{photo.content_type};base64,{encoded}"
    
    # Update pig photos
    photos = pig.get('photos', [])
    photos.append(photo_url)
    
    await db.pigs.update_one({"id": pig_id}, {"$set": {"photos": photos}})
    
    return {"message": "Photo uploaded successfully", "photo_url": photo_url}

# ============ CONVERSATION & MESSAGE ROUTES ============

@api_router.post("/conversations", response_model=Conversation)
async def create_conversation(conv_create: ConversationCreate, current_user: dict = Depends(get_current_user)):
    # Check if conversation already exists
    existing = await db.conversations.find_one({
        "pig_id": conv_create.pig_id,
        "participants": {"$all": [current_user["id"], conv_create.admin_id]}
    }, {"_id": 0})
    
    if existing:
        if isinstance(existing.get('created_at'), str):
            existing['created_at'] = datetime.fromisoformat(existing['created_at'])
        if existing.get('last_message_time') and isinstance(existing['last_message_time'], str):
            existing['last_message_time'] = datetime.fromisoformat(existing['last_message_time'])
        return existing
    
    conv_obj = Conversation(
        pig_id=conv_create.pig_id,
        participants=[current_user["id"], conv_create.admin_id]
    )
    doc = conv_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    if doc.get('last_message_time'):
        doc['last_message_time'] = doc['last_message_time'].isoformat()
    
    await db.conversations.insert_one(doc)
    return conv_obj

@api_router.get("/conversations", response_model=List[Conversation])
async def get_conversations(current_user: dict = Depends(get_current_user)):
    conversations = await db.conversations.find(
        {"participants": current_user["id"]},
        {"_id": 0}
    ).to_list(1000)
    
    for conv in conversations:
        if isinstance(conv['created_at'], str):
            conv['created_at'] = datetime.fromisoformat(conv['created_at'])
        if conv.get('last_message_time') and isinstance(conv['last_message_time'], str):
            conv['last_message_time'] = datetime.fromisoformat(conv['last_message_time'])
    
    return conversations

@api_router.post("/messages", response_model=Message)
async def send_message(message_data: MessageBase, current_user: dict = Depends(get_current_user)):
    message_obj = Message(
        conversation_id=message_data.conversation_id,
        message=message_data.message,
        sender_id=current_user["id"]
    )
    
    doc = message_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.messages.insert_one(doc)
    
    # Update conversation
    await db.conversations.update_one(
        {"id": message_data.conversation_id},
        {
            "$set": {
                "last_message": message_data.message,
                "last_message_time": datetime.now(timezone.utc).isoformat()
            }
        }
    )
    
    return message_obj

@api_router.get("/messages/{conversation_id}", response_model=List[Message])
async def get_messages(conversation_id: str, current_user: dict = Depends(get_current_user)):
    messages = await db.messages.find(
        {"conversation_id": conversation_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(1000)
    
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    
    return messages

# ============ RENTAL ROUTES ============

@api_router.post("/rentals", response_model=Rental)
async def create_rental(rental_data: RentalBase, current_user: dict = Depends(get_current_user)):
    # Check if pig exists and is available
    pig = await db.pigs.find_one({"id": rental_data.pig_id}, {"_id": 0})
    if not pig:
        raise HTTPException(status_code=404, detail="Pig not found")
    if pig["status"] != "available":
        raise HTTPException(status_code=400, detail="Pig is not available for rent")
    
    rental_obj = Rental(
        pig_id=rental_data.pig_id,
        renter_id=current_user["id"],
        notes=rental_data.notes
    )
    
    doc = rental_obj.model_dump()
    doc['start_date'] = doc['start_date'].isoformat()
    
    await db.rentals.insert_one(doc)
    
    # Update pig status
    await db.pigs.update_one({"id": rental_data.pig_id}, {"$set": {"status": "rented"}})
    
    return rental_obj

@api_router.get("/rentals", response_model=List[Rental])
async def get_rentals(current_user: dict = Depends(get_current_user)):
    query = {}
    if current_user["role"] != "admin":
        query["renter_id"] = current_user["id"]
    
    rentals = await db.rentals.find(query, {"_id": 0}).to_list(1000)
    
    for rental in rentals:
        if isinstance(rental['start_date'], str):
            rental['start_date'] = datetime.fromisoformat(rental['start_date'])
    
    return rentals

# ============ AI ROUTES ============

@api_router.post("/ai/chat", response_model=AIChatResponse)
async def ai_chat(request: AIChatRequest, current_user: dict = Depends(get_current_user)):
    try:
        session_id = request.session_id or str(uuid.uuid4())
        
        chat = LlmChat(
            api_key=os.environ['EMERGENT_LLM_KEY'],
            session_id=session_id,
            system_message="You are a helpful assistant for Whenjiz Piggery, a pig rental platform. Help users with questions about renting pigs, contracts, and pig care. Be friendly and informative."
        ).with_model("openai", "gpt-4o")
        
        user_message = UserMessage(text=request.message)
        response = await chat.send_message(user_message)
        
        return AIChatResponse(response=response, session_id=session_id)
    except Exception as e:
        logging.error(f"AI chat error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

@api_router.post("/ai/monitor")
async def ai_monitor(request: AIMonitorRequest, current_user: dict = Depends(get_admin_user)):
    try:
        # Get rental information
        rental = await db.rentals.find_one({"pig_id": request.pig_id, "status": "active"}, {"_id": 0})
        if not rental:
            raise HTTPException(status_code=404, detail="No active rental found for this pig")
        
        pig = await db.pigs.find_one({"id": request.pig_id}, {"_id": 0})
        
        # Create AI monitoring report
        chat = LlmChat(
            api_key=os.environ['EMERGENT_LLM_KEY'],
            session_id=str(uuid.uuid4()),
            system_message="You are an AI monitoring system for pig rentals. Provide health check reminders and care tips."
        ).with_model("openai", "gpt-4o")
        
        monitoring_prompt = f"""Generate a monitoring report for:
Pig: {pig['name']}, Breed: {pig['breed']}, Age: {pig['age_months']} months
Current Health Status: {pig['health_status']}
Rental Duration: {rental['start_date']}
Piglets Produced: {rental['piglets_produced']}

Provide:
1. Health check recommendations
2. Feeding guidelines
3. Contract compliance status
4. Any alerts or warnings"""
        
        user_message = UserMessage(text=monitoring_prompt)
        response = await chat.send_message(user_message)
        
        return {"report": response, "pig_id": request.pig_id}
    except Exception as e:
        logging.error(f"AI monitoring error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
