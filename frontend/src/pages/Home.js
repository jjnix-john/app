import { Link } from 'react-router-dom';
import { Navbar, Footer } from '../components/Layout';
import { ArrowRight, Shield, Heart, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API } from '../App';

export default function Home() {
  const [featuredPigs, setFeaturedPigs] = useState([]);

  useEffect(() => {
    fetchFeaturedPigs();
  }, []);

  const fetchFeaturedPigs = async () => {
    try {
      const response = await axios.get(`${API}/pigs?status=available`);
      setFeaturedPigs(response.data.slice(0, 3));
    } catch (error) {
      console.error('Failed to fetch pigs:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1674880785058-2c98aff0a62f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxwaWclMjBmYXJtJTIwcG9ydHJhaXQlMjBoZWFsdGh5JTIwcGlnc3xlbnwwfHx8fDE3NzA2NTA0MDV8MA&ixlib=rb-4.1.0&q=85"
            alt="Pig farm"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2F5233] mb-6 tracking-tight font-['Outfit']" data-testid="hero-heading">
              Rent Quality Pigs, Build Your Farm
            </h1>
            <p className="text-xl md:text-2xl text-[#5F6C7B] mb-8 leading-relaxed">
              Connect with trusted pig owners and start your farming journey with our fair rental contracts
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/rental" className="btn-primary text-center inline-block" data-testid="hero-browse-btn">
                Browse Available Pigs <ArrowRight className="inline-block ml-2" size={20} />
              </Link>
              <Link to="/about" className="btn-secondary text-center inline-block" data-testid="hero-learn-more-btn">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 md:px-8" data-testid="how-it-works-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F5233] mb-12 text-center font-['Outfit']">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center" data-testid="step-browse">
              <div className="w-16 h-16 bg-[#2F5233] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Browse Pigs</h3>
              <p className="text-lg text-[#5F6C7B]">
                View detailed profiles of available pigs including health status, age, and breed information
              </p>
            </div>
            <div className="card text-center" data-testid="step-contract">
              <div className="w-16 h-16 bg-[#E07A5F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Sign Contract</h3>
              <p className="text-lg text-[#5F6C7B]">
                Agree to our fair 50/50 profit split and 2-piglet return policy for breeding
              </p>
            </div>
            <div className="card text-center" data-testid="step-start">
              <div className="w-16 h-16 bg-[#81B29A] rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#2F5233] mb-3 font-['Outfit']">Start Farming</h3>
              <p className="text-lg text-[#5F6C7B]">
                Begin your pig farming journey with support from our community and AI monitoring
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pigs */}
      <section className="py-16 px-4 md:px-8 bg-white" data-testid="featured-pigs-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F5233] mb-12 text-center font-['Outfit']">Featured Pigs</h2>
          {featuredPigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPigs.map((pig) => (
                <Link to={`/pig/${pig.id}`} key={pig.id} className="card group" data-testid={`featured-pig-${pig.id}`}>
                  <div className="aspect-square bg-[#F4F1DE] rounded-xl mb-4 overflow-hidden">
                    {pig.photos && pig.photos[0] ? (
                      <img src={pig.photos[0]} alt={pig.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl">🐷</div>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-[#2F5233] mb-2 font-['Outfit']">{pig.name}</h3>
                  <p className="text-lg text-[#5F6C7B] mb-2">{pig.breed}</p>
                  <p className="text-base text-[#5F6C7B]">{pig.age_months} months old • {pig.weight_kg}kg</p>
                  <div className="mt-4 inline-block px-4 py-2 bg-[#2A9D8F]/10 text-[#2A9D8F] rounded-full text-sm font-medium">
                    {pig.status === 'available' ? 'Available' : pig.status}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-lg text-[#5F6C7B]">No pigs available at the moment. Check back soon!</p>
          )}
          <div className="text-center mt-12">
            <Link to="/rental" className="btn-primary" data-testid="view-all-pigs-btn">
              View All Available Pigs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 bg-[#2F5233]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Outfit']">Ready to Start Your Farming Journey?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join our community of successful pig farmers today
          </p>
          <Link to="/register" className="btn-secondary" data-testid="cta-register-btn">
            Create Free Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
