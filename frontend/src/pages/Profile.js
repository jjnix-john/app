import { Navbar, Footer } from '../components/Layout';
import { useContext } from 'react';
import { AuthContext } from '../App';
import { User, Mail, Phone, Award } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="profile-page">
      <Navbar />

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2F5233] mb-12 tracking-tight font-['Outfit'] text-center" data-testid="profile-heading">
            My Profile
          </h1>

          <div className="card mb-8">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 bg-[#2F5233] rounded-full flex items-center justify-center flex-shrink-0">
                <User className="text-white" size={48} />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[#2F5233] font-['Outfit']" data-testid="user-name">{user.name}</h2>
                <div className="inline-block px-4 py-2 bg-[#E07A5F]/20 text-[#E07A5F] rounded-full text-base font-medium mt-2">
                  {user.role === 'admin' ? 'Pig Owner' : 'Renter'}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2F5233]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#2F5233]" size={24} />
                </div>
                <div>
                  <p className="text-base text-[#5F6C7B]">Email</p>
                  <p className="text-lg text-[#3D405B]" data-testid="user-email">{user.email}</p>
                </div>
              </div>

              {user.phone && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E07A5F]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#E07A5F]" size={24} />
                  </div>
                  <div>
                    <p className="text-base text-[#5F6C7B]">Phone</p>
                    <p className="text-lg text-[#3D405B]" data-testid="user-phone">{user.phone}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#81B29A]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="text-[#81B29A]" size={24} />
                </div>
                <div>
                  <p className="text-base text-[#5F6C7B]">Member Since</p>
                  <p className="text-lg text-[#3D405B]" data-testid="user-created-at">{new Date(user.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={logout}
              className="btn-secondary"
              data-testid="profile-logout-btn"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
