import { Navbar, Footer } from '../components/Layout';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '../App';
import { toast } from 'sonner';
import { Calendar, Weight, Activity, MessageCircle, Facebook, Phone, ArrowLeft } from 'lucide-react';

export default function PigDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [pig, setPig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchPig();
  }, [id]);

  const fetchPig = async () => {
    try {
      const response = await axios.get(`${API}/pigs/${id}`);
      setPig(response.data);
    } catch (error) {
      console.error('Failed to fetch pig:', error);
      toast.error('Pig not found');
    } finally {
      setLoading(false);
    }
  };

  const handleContactOwner = async () => {
    if (!user) {
      toast.error('Please login to contact the owner');
      navigate('/login');
      return;
    }

    try {
      // Find admin user to create conversation
      const response = await axios.post(`${API}/conversations`, {
        pig_id: pig.id,
        admin_id: 'admin-user-id' // In production, fetch actual admin ID
      });
      navigate('/messages');
      toast.success('Conversation started!');
    } catch (error) {
      console.error('Failed to create conversation:', error);
      toast.error('Failed to start conversation');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F1DE]">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-xl text-[#5F6C7B]">Loading...</div>
        </div>
      </div>
    );
  }

  if (!pig) {
    return (
      <div className="min-h-screen bg-[#F4F1DE]">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-xl text-[#5F6C7B]">Pig not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="pig-detail-page">
      <Navbar />

      <section className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link to="/rental" className="inline-flex items-center gap-2 text-lg text-[#5F6C7B] hover:text-[#2F5233] mb-8 transition-colors" data-testid="back-to-rental-link">
            <ArrowLeft size={20} /> Back to Browse
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <div className="aspect-square bg-white rounded-2xl overflow-hidden mb-4 shadow-md">
                {pig.photos && pig.photos[selectedImage] ? (
                  <img src={pig.photos[selectedImage]} alt={pig.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-9xl">🐷</div>
                )}
              </div>
              {pig.photos && pig.photos.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {pig.photos.map((photo, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-[#2F5233]' : 'border-transparent'
                      }`}
                    >
                      <img src={photo} alt={`${pig.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pig Details */}
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-[#2F5233] mb-3 font-['Outfit']" data-testid="pig-name">{pig.name}</h1>
                  <p className="text-2xl text-[#5F6C7B] font-['Outfit']">{pig.breed}</p>
                </div>
                <div className={`px-6 py-3 rounded-full text-lg font-medium ${
                  pig.status === 'available' ? 'bg-[#2A9D8F]/20 text-[#2A9D8F]' :
                  pig.status === 'rented' ? 'bg-[#E9C46A]/20 text-[#E9C46A]' :
                  'bg-[#E76F51]/20 text-[#E76F51]'
                }`} data-testid="pig-status">
                  {pig.status.charAt(0).toUpperCase() + pig.status.slice(1)}
                </div>
              </div>

              <div className="card mb-6">
                <h2 className="text-2xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Details</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#2F5233]/10 rounded-full flex items-center justify-center">
                      <Calendar className="text-[#2F5233]" size={24} />
                    </div>
                    <div>
                      <p className="text-base text-[#5F6C7B]">Age</p>
                      <p className="text-xl font-bold text-[#3D405B] font-['Chivo']">{pig.age_months} months</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#E07A5F]/10 rounded-full flex items-center justify-center">
                      <Weight className="text-[#E07A5F]" size={24} />
                    </div>
                    <div>
                      <p className="text-base text-[#5F6C7B]">Weight</p>
                      <p className="text-xl font-bold text-[#3D405B] font-['Chivo']">{pig.weight_kg} kg</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#81B29A]/10 rounded-full flex items-center justify-center">
                      <Activity className="text-[#81B29A]" size={24} />
                    </div>
                    <div>
                      <p className="text-base text-[#5F6C7B]">Health Status</p>
                      <p className="text-xl font-bold text-[#3D405B]">{pig.health_status}</p>
                    </div>
                  </div>
                </div>
              </div>

              {pig.description && (
                <div className="card mb-6">
                  <h2 className="text-2xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Description</h2>
                  <p className="text-lg text-[#5F6C7B] leading-relaxed">{pig.description}</p>
                </div>
              )}

              {/* Contact Options */}
              {pig.status === 'available' && (
                <div className="card" data-testid="contact-section">
                  <h2 className="text-2xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Interested?</h2>
                  <p className="text-lg text-[#5F6C7B] mb-6">Contact the owner to discuss rental terms</p>
                  <div className="space-y-3">
                    <button
                      onClick={handleContactOwner}
                      className="btn-primary w-full"
                      data-testid="contact-owner-btn"
                    >
                      <MessageCircle className="inline-block mr-2" size={20} />
                      Message Owner
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href="https://wa.me/15551234567"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-center"
                        data-testid="whatsapp-contact-btn"
                      >
                        <Phone className="inline-block mr-2" size={20} />
                        WhatsApp
                      </a>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-center"
                        data-testid="facebook-contact-btn"
                      >
                        <Facebook className="inline-block mr-2" size={20} />
                        Facebook
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 p-6 bg-[#E9C46A]/20 border-l-4 border-[#E9C46A] rounded-xl">
                <p className="text-base text-[#5F6C7B]">
                  <strong>Reminder:</strong> All rentals are subject to our{' '}
                  <Link to="/terms" className="text-[#2F5233] font-medium hover:text-[#E07A5F] transition-colors">
                    Terms & Conditions
                  </Link>
                  {' '}including the 50/50 profit split and 2-piglet return policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
