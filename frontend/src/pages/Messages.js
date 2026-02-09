import { Navbar, Footer } from '../components/Layout';
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '../App';
import { toast } from 'sonner';
import { Send, MessageCircle } from 'lucide-react';

export default function Messages() {
  const { user } = useContext(AuthContext);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.id);
    }
  }, [selectedConversation]);

  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API}/conversations`);
      setConversations(response.data);
      if (response.data.length > 0) {
        setSelectedConversation(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId) => {
    try {
      const response = await axios.get(`${API}/messages/${conversationId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !selectedConversation) return;

    try {
      const response = await axios.post(`${API}/messages`, {
        conversation_id: selectedConversation.id,
        message: input
      });
      setMessages([...messages, response.data]);
      setInput('');
      fetchConversations(); // Update conversation list
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F1DE]">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-xl text-[#5F6C7B]">Loading messages...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="messages-page">
      <Navbar />

      <section className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2F5233] mb-8 tracking-tight font-['Outfit']" data-testid="messages-heading">
            Messages
          </h1>

          {conversations.length === 0 ? (
            <div className="card text-center py-20" data-testid="no-conversations">
              <MessageCircle className="mx-auto mb-4 text-[#5F6C7B]" size={48} />
              <p className="text-xl text-[#5F6C7B] mb-4">No conversations yet</p>
              <p className="text-lg text-[#5F6C7B]">Start a conversation by contacting a pig owner from the rental area.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
              {/* Conversations List */}
              <div className="lg:col-span-1 card overflow-y-auto" data-testid="conversations-list">
                <h2 className="text-xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Conversations</h2>
                <div className="space-y-2">
                  {conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv)}
                      className={`w-full text-left p-4 rounded-xl transition-colors ${
                        selectedConversation?.id === conv.id
                          ? 'bg-[#2F5233] text-white'
                          : 'bg-[#F4F1DE] text-[#3D405B] hover:bg-[#E07A5F]/20'
                      }`}
                      data-testid={`conversation-${conv.id}`}
                    >
                      <div className="font-medium mb-1">Pig ID: {conv.pig_id.slice(0, 8)}</div>
                      {conv.last_message && (
                        <div className="text-sm opacity-80 truncate">{conv.last_message}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages Area */}
              <div className="lg:col-span-3 card flex flex-col" data-testid="messages-area">
                {selectedConversation ? (
                  <>
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-4 bg-[#F4F1DE] rounded-xl" data-testid="messages-container">
                      {messages.length === 0 ? (
                        <div className="text-center py-8 text-[#5F6C7B]">
                          No messages yet. Start the conversation!
                        </div>
                      ) : (
                        messages.map((message, index) => (
                          <div
                            key={index}
                            className={`flex ${message.sender_id === user.id ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] rounded-2xl px-6 py-3 ${
                                message.sender_id === user.id
                                  ? 'bg-[#2F5233] text-white'
                                  : 'bg-white text-[#3D405B] shadow-sm'
                              }`}
                              data-testid={`message-${message.id}`}
                            >
                              <p className="text-lg leading-relaxed">{message.message}</p>
                              <p className={`text-sm mt-2 ${
                                message.sender_id === user.id ? 'text-white/70' : 'text-[#5F6C7B]'
                              }`}>
                                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Input */}
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        className="flex-1 input-field"
                        data-testid="message-input"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                        data-testid="send-message-btn"
                      >
                        <Send size={20} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-[#5F6C7B]">
                    Select a conversation to view messages
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
