
import React, { useState, useEffect, useMemo } from 'react';
import { Pet, UserRole, PetType } from '../types';
import PetCard from './PetCard';
import { ICONS } from '../constants';

const API_BASE_URL = '/api';

const CustomerPortal: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<PetType | 'All'>('All');
  const [isSearching, setIsSearching] = useState(false);
  const [adoptionSuccess, setAdoptionSuccess] = useState<string | null>(null);

  useEffect(() => {
    loadPets();
  }, []);

  const loadPets = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/pets`);
      const data = await response.json();
      if (data.success) {
        // Map backend data to frontend format
        const mappedPets = data.data.map((pet: any) => ({
          ...pet,
          id: pet._id,
          type: pet.animalType,
          image: pet.image || `https://picsum.photos/seed/${pet.name}/600/400`
        }));
        setPets(mappedPets);
      }
    } catch (error) {
      console.error('Failed to load pets:', error);
    }
  };

  const filteredPets = useMemo(() => {
    let result = pets;
    if (activeFilter !== 'All') {
      result = result.filter(p => p.type === activeFilter);
    }
    if (searchQuery.trim() && !isSearching) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.breed.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q)
      );
    }
    return result;
  }, [pets, activeFilter, searchQuery, isSearching]);

  const handleAdopt = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/pets/${id}/book`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      
      if (data.success) {
        await loadPets(); // Reload pets to get updated status
        setAdoptionSuccess('Pet booking request submitted successfully!');
        setTimeout(() => setAdoptionSuccess(null), 3000);
      } else {
        alert('Failed to submit booking request: ' + (data.error || data.message));
      }
    } catch (error) {
      console.error('Error booking pet:', error);
      alert('Failed to submit booking request. Please try again.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Find Your New Best Friend</h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Every pet deserves a loving home. Browse through our available pets and find the one that speaks to your heart.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 mb-10 sticky top-20 z-40 backdrop-blur-md bg-white/90">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
              {ICONS.Search('w-5 h-5')}
            </div>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by breed, color, personality..." 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {['All', PetType.DOG, PetType.CAT, PetType.RABBIT].map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type as any)}
                className={`px-6 py-2 rounded-2xl font-semibold whitespace-nowrap transition-all border ${
                  activeFilter === type 
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-100' 
                  : 'bg-white border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-500'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {adoptionSuccess && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-green-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <span className="font-bold">Congratulations! {adoptionSuccess} is now part of your family!</span>
          </div>
        </div>
      )}

      {/* Pet Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredPets.map(pet => (
          <PetCard 
            key={pet.id} 
            pet={pet} 
            role={UserRole.CUSTOMER}
            onAdopt={handleAdopt}
          />
        ))}
        {filteredPets.length === 0 && (
          <div className="col-span-full py-24 text-center">
            <div className="mb-4 flex justify-center opacity-20">{ICONS.Search('w-16 h-16')}</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No pets found</h3>
            <p className="text-slate-500">Try adjusting your filters or searching for something else!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerPortal;
