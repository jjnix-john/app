import { Navbar, Footer } from '../components/Layout';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Upload } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Button } from '../components/ui/button';

export default function AdminDashboard() {
  const [pigs, setPigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingPig, setEditingPig] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age_months: '',
    weight_kg: '',
    health_status: '',
    description: '',
    status: 'available'
  });

  useEffect(() => {
    fetchPigs();
  }, []);

  const fetchPigs = async () => {
    try {
      const response = await axios.get(`${API}/pigs`);
      setPigs(response.data);
    } catch (error) {
      console.error('Failed to fetch pigs:', error);
      toast.error('Failed to load pigs');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingPig) {
        await axios.put(`${API}/pigs/${editingPig.id}`, formData);
        toast.success('Pig updated successfully!');
      } else {
        await axios.post(`${API}/pigs`, formData);
        toast.success('Pig added successfully!');
      }
      setShowDialog(false);
      resetForm();
      fetchPigs();
    } catch (error) {
      console.error('Failed to save pig:', error);
      toast.error(error.response?.data?.detail || 'Failed to save pig');
    }
  };

  const handleEdit = (pig) => {
    setEditingPig(pig);
    setFormData({
      name: pig.name,
      breed: pig.breed,
      age_months: pig.age_months,
      weight_kg: pig.weight_kg,
      health_status: pig.health_status,
      description: pig.description || '',
      status: pig.status
    });
    setShowDialog(true);
  };

  const handleDelete = async (pigId) => {
    if (!window.confirm('Are you sure you want to delete this pig?')) return;

    try {
      await axios.delete(`${API}/pigs/${pigId}`);
      toast.success('Pig deleted successfully!');
      fetchPigs();
    } catch (error) {
      console.error('Failed to delete pig:', error);
      toast.error('Failed to delete pig');
    }
  };

  const handlePhotoUpload = async (pigId, event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      await axios.post(`${API}/pigs/${pigId}/photos`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Photo uploaded successfully!');
      fetchPigs();
    } catch (error) {
      console.error('Failed to upload photo:', error);
      toast.error('Failed to upload photo');
    }
  };

  const resetForm = () => {
    setEditingPig(null);
    setFormData({
      name: '',
      breed: '',
      age_months: '',
      weight_kg: '',
      health_status: '',
      description: '',
      status: 'available'
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="admin-dashboard-page">
      <Navbar />

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#2F5233] tracking-tight font-['Outfit']" data-testid="admin-heading">
              Admin Dashboard
            </h1>
            <button
              onClick={() => { resetForm(); setShowDialog(true); }}
              className="btn-primary"
              data-testid="add-pig-btn"
            >
              <Plus className="inline-block mr-2" size={20} />
              Add New Pig
            </button>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="text-xl text-[#5F6C7B]">Loading...</div>
            </div>
          ) : pigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="admin-pigs-grid">
              {pigs.map((pig) => (
                <div key={pig.id} className="card" data-testid={`admin-pig-${pig.id}`}>
                  <div className="aspect-square bg-[#F4F1DE] rounded-xl mb-4 overflow-hidden relative group">
                    {pig.photos && pig.photos[0] ? (
                      <img src={pig.photos[0]} alt={pig.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl">🐷</div>
                    )}
                    <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <Upload className="text-white" size={32} />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(pig.id, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <h3 className="text-2xl font-bold text-[#2F5233] mb-2 font-['Outfit']">{pig.name}</h3>
                  <p className="text-lg text-[#5F6C7B] mb-2">{pig.breed}</p>
                  <p className="text-base text-[#5F6C7B] mb-3">{pig.age_months} months • {pig.weight_kg}kg</p>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="inline-block px-3 py-1 bg-[#2A9D8F]/10 text-[#2A9D8F] rounded-full text-sm font-medium">
                      {pig.health_status}
                    </div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      pig.status === 'available' ? 'bg-[#2A9D8F]/20 text-[#2A9D8F]' :
                      pig.status === 'rented' ? 'bg-[#E9C46A]/20 text-[#E9C46A]' :
                      'bg-[#E76F51]/20 text-[#E76F51]'
                    }`}>
                      {pig.status}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(pig)}
                      className="flex-1 h-10 px-4 bg-[#2F5233] text-white rounded-xl hover:bg-[#E07A5F] transition-colors text-base"
                      data-testid={`edit-pig-${pig.id}`}
                    >
                      <Edit className="inline-block mr-2" size={16} />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(pig.id)}
                      className="h-10 px-4 bg-[#E76F51] text-white rounded-xl hover:bg-[#E76F51]/80 transition-colors text-base"
                      data-testid={`delete-pig-${pig.id}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 card">
              <p className="text-xl text-[#5F6C7B] mb-6">No pigs added yet. Add your first pig to get started!</p>
              <button onClick={() => { resetForm(); setShowDialog(true); }} className="btn-primary">
                Add Your First Pig
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="pig-form-dialog">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#2F5233] font-['Outfit']">
              {editingPig ? 'Edit Pig' : 'Add New Pig'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6 mt-4" data-testid="pig-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Bella"
                  data-testid="pig-name-input"
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Breed</label>
                <input
                  type="text"
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Yorkshire"
                  data-testid="pig-breed-input"
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Age (months)</label>
                <input
                  type="number"
                  name="age_months"
                  value={formData.age_months}
                  onChange={handleChange}
                  required
                  min="0"
                  className="input-field"
                  placeholder="e.g., 12"
                  data-testid="pig-age-input"
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Weight (kg)</label>
                <input
                  type="number"
                  name="weight_kg"
                  value={formData.weight_kg}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.1"
                  className="input-field"
                  placeholder="e.g., 80.5"
                  data-testid="pig-weight-input"
                />
              </div>
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Health Status</label>
                <select
                  name="health_status"
                  value={formData.health_status}
                  onChange={handleChange}
                  required
                  className="input-field"
                  data-testid="pig-health-select"
                >
                  <option value="">Select status</option>
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Needs Attention">Needs Attention</option>
                </select>
              </div>
              <div>
                <label className="block text-lg font-medium text-[#3D405B] mb-2">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                  className="input-field"
                  data-testid="pig-status-select"
                >
                  <option value="available">Available</option>
                  <option value="rented">Rented</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-lg font-medium text-[#3D405B] mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="input-field"
                placeholder="Add any additional details about the pig..."
                data-testid="pig-description-input"
              ></textarea>
            </div>
            <div className="flex gap-4">
              <Button type="submit" className="btn-primary flex-1" data-testid="pig-form-submit">
                {editingPig ? 'Update Pig' : 'Add Pig'}
              </Button>
              <Button type="button" onClick={() => { setShowDialog(false); resetForm(); }} className="btn-secondary" data-testid="pig-form-cancel">
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
