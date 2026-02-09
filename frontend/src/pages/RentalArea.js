import { Navbar, Footer } from '../components/Layout';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API } from '../App';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';

export default function RentalArea() {
  const [pigs, setPigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPigs();
  }, [filter]);

  const fetchPigs = async () => {
    setLoading(true);
    try {
      const url = filter === 'all' ? `${API}/pigs` : `${API}/pigs?status=${filter}`;
      const response = await axios.get(url);
      setPigs(response.data);
    } catch (error) {
      console.error('Failed to fetch pigs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPigs = pigs.filter(pig =>
    pig.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pig.breed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="rental-area-page">
      <Navbar />

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2F5233] mb-8 tracking-tight font-['Outfit'] text-center" data-testid="rental-heading">
            Browse Available Pigs
          </h1>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-12" data-testid="search-filter-section">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#5F6C7B]" size={24} />
              <input
                type="text"
                placeholder="Search by name or breed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
                data-testid="search-input"
              />
            </div>
            <div className="flex gap-2">
              <Filter className="text-[#5F6C7B] mt-3" size={24} />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input-field min-w-[180px]"
                data-testid="filter-select"
              >
                <option value="all">All Pigs</option>
                <option value="available">Available</option>
                <option value="rented">Rented</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
          </div>

          {/* Pigs Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="text-xl text-[#5F6C7B]">Loading pigs...</div>
            </div>
          ) : filteredPigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="pigs-grid">
              {filteredPigs.map((pig) => (
                <Link to={`/pig/${pig.id}`} key={pig.id} className="card group" data-testid={`pig-card-${pig.id}`}>
                  <div className="aspect-square bg-[#F4F1DE] rounded-xl mb-4 overflow-hidden">
                    {pig.photos && pig.photos[0] ? (
                      <img src={pig.photos[0]} alt={pig.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl">🐷</div>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-[#2F5233] mb-2 font-['Outfit']">{pig.name}</h3>
                  <p className="text-lg text-[#5F6C7B] mb-2">{pig.breed}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-base text-[#5F6C7B]">{pig.age_months} months old</span>
                    <span className="text-base text-[#5F6C7B] font-['Chivo']">{pig.weight_kg}kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-block px-4 py-2 bg-[#2A9D8F]/10 text-[#2A9D8F] rounded-full text-sm font-medium">
                      {pig.health_status}
                    </div>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                      pig.status === 'available' ? 'bg-[#2A9D8F]/20 text-[#2A9D8F]' :
                      pig.status === 'rented' ? 'bg-[#E9C46A]/20 text-[#E9C46A]' :
                      'bg-[#E76F51]/20 text-[#E76F51]'
                    }`}>
                      {pig.status.charAt(0).toUpperCase() + pig.status.slice(1)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 card" data-testid="no-results">
              <p className="text-xl text-[#5F6C7B]">No pigs found matching your criteria.</p>
              <button onClick={() => { setSearchTerm(''); setFilter('all'); }} className="btn-primary mt-6">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
