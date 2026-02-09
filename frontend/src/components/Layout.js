import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../App';
import { Menu, X, User, LogOut, MessageCircle, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2F5233] rounded-full flex items-center justify-center">
              <span className="text-2xl text-white">🐷</span>
            </div>
            <span className="text-2xl font-bold text-[#2F5233] font-['Outfit']">Whenjiz Piggery</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-home-link">Home</Link>
            <Link to="/about" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-about-link">About</Link>
            <Link to="/contact" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-contact-link">Contact</Link>
            <Link to="/rental" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-rental-link">Browse Pigs</Link>
            <Link to="/terms" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-terms-link">Terms</Link>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-lg text-[#E07A5F] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-admin-link">
                    <LayoutDashboard className="inline-block mr-1" size={20} />Admin
                  </Link>
                )}
                <Link to="/messages" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-messages-link">
                  <MessageCircle className="inline-block mr-1" size={20} />Messages
                </Link>
                <Link to="/profile" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-profile-link">
                  <User className="inline-block mr-1" size={20} />{user.name}
                </Link>
                <button onClick={logout} className="text-lg text-[#E07A5F] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-logout-btn">
                  <LogOut className="inline-block mr-1" size={20} />Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-lg text-[#3D405B] hover:text-[#2F5233] font-medium transition-colors" data-testid="nav-login-link">Login</Link>
                <Link to="/register" className="btn-primary" data-testid="nav-register-link">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-gray-200" data-testid="mobile-menu">
            <Link to="/" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-home-link">Home</Link>
            <Link to="/about" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-about-link">About</Link>
            <Link to="/contact" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-contact-link">Contact</Link>
            <Link to="/rental" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-rental-link">Browse Pigs</Link>
            <Link to="/terms" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-terms-link">Terms</Link>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="block text-lg text-[#E07A5F] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-admin-link">Admin Dashboard</Link>
                )}
                <Link to="/messages" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-messages-link">Messages</Link>
                <Link to="/profile" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-profile-link">Profile</Link>
                <button onClick={logout} className="block text-lg text-[#E07A5F] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-logout-btn">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-lg text-[#3D405B] hover:text-[#2F5233] font-medium" data-testid="mobile-nav-login-link">Login</Link>
                <Link to="/register" className="btn-primary inline-block" data-testid="mobile-nav-register-link">Get Started</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#2F5233] text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 font-['Outfit']">Whenjiz Piggery</h3>
            <p className="text-lg opacity-90">Connecting pig owners with aspiring farmers</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 font-['Outfit']">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-lg hover:text-[#81B29A] transition-colors">About Us</Link>
              <Link to="/terms" className="block text-lg hover:text-[#81B29A] transition-colors">Terms & Contract</Link>
              <Link to="/contact" className="block text-lg hover:text-[#81B29A] transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 font-['Outfit']">Contact Info</h4>
            <p className="text-lg opacity-90">Email: info@whenjizpiggery.com</p>
            <p className="text-lg opacity-90">Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-lg opacity-75">&copy; 2024 Whenjiz Piggery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
