import { Navbar, Footer } from '../components/Layout';
import { Mail, Phone, Facebook, MessageCircle, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="contact-page">
      <Navbar />

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2F5233] mb-12 tracking-tight font-['Outfit'] text-center" data-testid="contact-heading">
            Get In Touch
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2F5233] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2F5233] mb-2 font-['Outfit']">Email Us</h3>
                    <a href="mailto:info@whenjizpiggery.com" className="text-lg text-[#5F6C7B] hover:text-[#2F5233] transition-colors" data-testid="email-link">
                      info@whenjizpiggery.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E07A5F] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2F5233] mb-2 font-['Outfit']">Call Us</h3>
                    <a href="tel:+15551234567" className="text-lg text-[#5F6C7B] hover:text-[#2F5233] transition-colors" data-testid="phone-link">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#81B29A] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2F5233] mb-2 font-['Outfit']">Visit Us</h3>
                    <p className="text-lg text-[#5F6C7B]">
                      123 Farm Road<br />
                      Rural County, State 12345
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="card" data-testid="social-media-section">
                <h3 className="text-xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Connect With Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-[#2F5233] rounded-full flex items-center justify-center hover:bg-[#E07A5F] transition-colors"
                    data-testid="facebook-link"
                  >
                    <Facebook className="text-white" size={28} />
                  </a>
                  <a
                    href="https://wa.me/15551234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-[#2F5233] rounded-full flex items-center justify-center hover:bg-[#E07A5F] transition-colors"
                    data-testid="whatsapp-link"
                  >
                    <MessageCircle className="text-white" size={28} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h2 className="text-2xl font-bold text-[#2F5233] mb-6 font-['Outfit']">Send Us a Message</h2>
              <form className="space-y-6" data-testid="contact-form">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-[#3D405B] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="input-field"
                    placeholder="John Doe"
                    data-testid="contact-name-input"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-lg font-medium text-[#3D405B] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="input-field"
                    placeholder="john@example.com"
                    data-testid="contact-email-input"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-lg font-medium text-[#3D405B] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="input-field"
                    placeholder="How can we help?"
                    data-testid="contact-subject-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-lg font-medium text-[#3D405B] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    className="input-field"
                    placeholder="Tell us what you need..."
                    data-testid="contact-message-input"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full" data-testid="contact-submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
