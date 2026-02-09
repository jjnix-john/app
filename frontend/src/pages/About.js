import { Navbar, Footer } from '../components/Layout';
import { Users, Target, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="about-page">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2F5233] mb-8 tracking-tight font-['Outfit']" data-testid="about-heading">
            About Whenjiz Piggery
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xl text-[#5F6C7B] mb-6 leading-relaxed">
                We are dedicated to connecting pig owners with aspiring farmers through a fair and transparent rental system. Our mission is to make pig farming accessible to everyone while ensuring ethical treatment and sustainable practices.
              </p>
              <p className="text-xl text-[#5F6C7B] mb-6 leading-relaxed">
                Founded by experienced farmers, we understand the challenges of starting in agriculture. That's why we created a platform that benefits both pig owners and renters through our innovative profit-sharing model.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1595956481935-a9e254951d49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxoYXBweSUyMGZhcm1lciUyMHBvcnRyYWl0JTIwZWxkZXJseSUyMGZyaWVuZGx5fGVufDB8fHx8MTc3MDY1MDQwOXww&ixlib=rb-4.1.0&q=85"
                alt="Farmer portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 md:px-8 bg-white" data-testid="values-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F5233] mb-12 text-center font-['Outfit']">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#2F5233] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Community First</h3>
              <p className="text-lg text-[#5F6C7B]">
                Building strong relationships between pig owners and farmers for mutual success
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#E07A5F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Fair Practices</h3>
              <p className="text-lg text-[#5F6C7B]">
                Transparent contracts with equal profit sharing and clear terms for everyone
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-[#81B29A] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Quality Care</h3>
              <p className="text-lg text-[#5F6C7B]">
                Ensuring all pigs receive proper care and monitoring throughout the rental period
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 md:px-8" data-testid="mission-section">
        <div className="max-w-4xl mx-auto card">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F5233] mb-6 font-['Outfit']">Our Mission</h2>
          <p className="text-xl text-[#5F6C7B] mb-4 leading-relaxed">
            To democratize access to pig farming by creating a sustainable marketplace that benefits both owners and renters. We believe in:
          </p>
          <ul className="space-y-3 text-lg text-[#5F6C7B]">
            <li className="flex items-start gap-3">
              <span className="text-[#2A9D8F] text-2xl">✓</span>
              <span>Fair profit-sharing models that reward both parties</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#2A9D8F] text-2xl">✓</span>
              <span>Transparent contracts with no hidden fees</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#2A9D8F] text-2xl">✓</span>
              <span>AI-powered monitoring to ensure pig health and welfare</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#2A9D8F] text-2xl">✓</span>
              <span>Building a supportive community of farmers</span>
            </li>
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  );
}
