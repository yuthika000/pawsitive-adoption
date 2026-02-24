
import React, { useState } from 'react';
import { Pet, UserRole } from '../types';
import { ICONS } from '../constants';

interface PetCardProps {
  pet: Pet;
  role: UserRole;
  onDelete?: (id: string) => void;
  onAdopt?: (id: string) => void;
}

const PetCard: React.FC<PetCardProps> = ({ pet, role, onDelete, onAdopt }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const getImageUrl = () => {
    if (imageError) {
      return `https://picsum.photos/seed/${pet.name}/600/400`;
    }
    
    if (pet.image.startsWith('http')) {
      return pet.image;
    }
    
    // Try different URL formats to avoid CORS issues
    const baseUrl = pet.image.startsWith('/uploads') ? `http://localhost:5000${pet.image}` : pet.image;
    return baseUrl;
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 group">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-slate-400">Loading...</div>
          </div>
        )}
        <img 
          src={getImageUrl()}
          alt={pet.name} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          crossOrigin="anonymous"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold shadow-sm ${
            pet.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {pet.status}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-slate-800">{pet.name}</h3>
            <p className="text-sm text-slate-500 font-medium">{pet.breed} • {pet.age}</p>
          </div>
          <div className="bg-slate-50 p-2 rounded-lg">
            {pet.type === 'Dog' ? ICONS.Dog('w-5 h-5 text-orange-500') : ICONS.Cat('w-5 h-5 text-sky-500')}
          </div>
        </div>
        
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {pet.description}
        </p>
        
        <div className="flex gap-2 mb-4">
          <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">{pet.gender}</span>
          <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">{pet.color}</span>
        </div>

        <div className="flex gap-2">
          {role === UserRole.ADMIN ? (
            <>
              <button 
                onClick={() => onDelete?.(pet.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-600 py-2 rounded-xl text-sm font-semibold transition-colors border border-slate-200"
              >
                {ICONS.Delete('w-4 h-4')} Remove
              </button>
            </>
          ) : (
            <button 
              disabled={pet.status === 'Adopted'}
              onClick={() => onAdopt?.(pet.id)}
              className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
                pet.status === 'Available' 
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200' 
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              {pet.status === 'Available' ? 'Adopt Me!' : 'Already Home'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PetCard;
