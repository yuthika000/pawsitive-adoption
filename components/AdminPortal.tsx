import React, { useState, useEffect } from 'react';
import { Pet, PetType, Gender, UserRole } from '../types';
import { ICONS } from '../constants';
import PetCard from './PetCard';

const API_BASE_URL = '/api';

const AdminPortal: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [bookedPets, setBookedPets] = useState<Pet[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<'available' | 'booked'>('available');
  const [formData, setFormData] = useState({
    name: '',
    type: PetType.DOG,
    breed: '',
    gender: Gender.MALE,
    color: '',
    age: '',
    description: '',
    imageFile: null as File | null
  });

  useEffect(() => {
    loadBookedPets();
    loadNotifications();
    // Refresh notifications every 10 seconds
    const interval = setInterval(() => {
      loadNotifications();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setNotifications(data.data);
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const loadBookedPets = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/pets/admin/all`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        // Map backend data to frontend format and separate by status
        const mappedPets = data.data.map((pet: any) => ({
          ...pet,
          id: pet._id,
          type: pet.animalType,
          image: pet.image || `https://picsum.photos/seed/${pet.name}/600/400`
        }));
        
        const available = mappedPets.filter((pet: Pet) => pet.status === 'Available');
        const booked = mappedPets.filter((pet: Pet) => pet.status === 'Booked');
        
        setPets(available);
        setBookedPets(booked);
      }
    } catch (error) {
      console.error('Failed to load pets:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, imageFile: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('animalType', formData.type);
      formDataToSend.append('breed', formData.breed);
      formDataToSend.append('gender', formData.gender);
      formDataToSend.append('color', formData.color);
      formDataToSend.append('age', formData.age);
      formDataToSend.append('description', formData.description);
      
      if (formData.imageFile) {
        formDataToSend.append('image', formData.imageFile);
      }

      const response = await fetch(`${API_BASE_URL}/pets`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      const data = await response.json();
      
      if (data.success) {
        await loadBookedPets();
        setIsAdding(false);
        setFormData({
          name: '',
          type: PetType.DOG,
          breed: '',
          gender: Gender.MALE,
          color: '',
          age: '',
          description: '',
          imageFile: null
        });
        alert('Pet added successfully!');
      } else {
        alert('Failed to add pet: ' + (data.error || data.message));
      }
    } catch (error) {
      console.error('Error adding pet:', error);
      alert('Failed to add pet. Please try again.');
    }
  };

  const handleDelete = async (petId: string) => {
    if (!window.confirm('Are you sure you want to delete this pet?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/pets/${petId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        await loadBookedPets();
        alert('Pet deleted successfully!');
      } else {
        alert('Failed to delete pet: ' + (data.error || data.message));
      }
    } catch (error) {
      console.error('Failed to delete pet:', error);
      alert('Failed to delete pet. Please try again.');
    }
  };

  const handleApproveAdoption = async (petId: string) => {
    if (!window.confirm('Are you sure you want to approve this adoption? This will send a confirmation email to the customer.')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/pets/${petId}/adopt`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        await loadBookedPets();
        alert('Adoption approved! Confirmation email sent to customer.');
      } else {
        alert('Failed to approve adoption: ' + (data.error || data.message));
      }
    } catch (error) {
      console.error('Failed to approve adoption:', error);
      alert('Failed to approve adoption. Please try again.');
    }
  };

  const handleTrailInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setTrailFormData({ ...trailFormData, [e.target.name]: e.target.value });
  };

  const handleTrailFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setTrailFormData({ ...trailFormData, imageFile: e.target.files[0] });
    }
  };

  const handleTrailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    formDataToSend.append('name', trailFormData.name);
    formDataToSend.append('type', trailFormData.type);
    formDataToSend.append('breed', trailFormData.breed);
    formDataToSend.append('gender', trailFormData.gender);
    formDataToSend.append('color', trailFormData.color);
    formDataToSend.append('age', trailFormData.age);
    formDataToSend.append('description', trailFormData.description);
    formDataToSend.append('location', trailFormData.location);
    formDataToSend.append('healthStatus', trailFormData.healthStatus);
    formDataToSend.append('status', trailFormData.status);
    formDataToSend.append('notes', trailFormData.notes);
    
    if (trailFormData.imageFile) {
      formDataToSend.append('image', trailFormData.imageFile);
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/trail-animals`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });
      
      const data = await response.json();
      
      if (data.success) {
        await loadTrailAnimals();
        setIsAddingTrail(false);
        setTrailFormData({
          name: '',
          type: 'Dog',
          breed: '',
          gender: 'Male',
          color: '',
          age: '',
          description: '',
          location: '',
          healthStatus: 'Needs Medical Care',
          status: 'In Shelter',
          notes: '',
          imageFile: null
        });
        alert('Trail animal registered successfully!');
      } else {
        alert('Failed to register trail animal: ' + (data.error || data.message));
      }
    } catch (error) {
      console.error('Error registering trail animal:', error);
      alert('Failed to register trail animal. Please try again.');
    }
  };

  const clearNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setNotifications([]);
        setShowNotifs(false);
      }
    } catch (error) {
      console.error('Failed to clear notifications:', error);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Update local state
      setNotifications(prev => 
        prev.map(notif => 
          notif._id === id ? { ...notif, isRead: true } : notif
        )
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Admin Portal</h2>
          <p className="text-slate-500">Manage pet listings and adoption requests.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => setShowNotifs(!showNotifs)}
              className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:text-orange-500 hover:bg-orange-50 transition-all relative"
            >
              {ICONS.Bell('w-6 h-6')}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {showNotifs && (
              <div className="absolute right-0 mt-3 w-80 bg-white rounded-[2rem] shadow-2xl border border-slate-100 z-50 overflow-hidden">
                <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                  <h4 className="font-bold text-slate-800">Notifications</h4>
                  <button onClick={clearNotifications} className="text-xs font-bold text-slate-400 hover:text-red-500">Clear all</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400">
                      <p className="text-sm">No new adoption alerts.</p>
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n._id} 
                        className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!n.isRead ? 'bg-orange-50/30' : ''}`}
                        onClick={() => !n.isRead && markAsRead(n._id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-green-100 text-green-600 p-2 rounded-xl">
                            {ICONS.Check('w-4 h-4')}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-slate-800">{n.title}</p>
                            <p className="text-xs text-slate-600 mt-1">{n.message}</p>
                            <p className="text-[10px] text-slate-400 mt-1">
                              {new Date(n.createdAt).toLocaleDateString()} at {new Date(n.createdAt).toLocaleTimeString()}
                            </p>
                          </div>
                          {!n.isRead && (
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-orange-100"
          >
            {ICONS.Plus('w-5 h-5')} Add New Pet
          </button>
          
          {activeTab === 'trail' && (
            <button 
              onClick={() => setIsAddingTrail(true)}
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-green-100"
            >
              {ICONS.Plus('w-5 h-5')} Add Trail Animal
            </button>
          )}
        </div>
      </div>

      {/* Tabs for Available, Booked Pets and Trail Animals */}
      <div className="bg-white rounded-3xl p-2 mb-8 shadow-sm border border-slate-100">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('available')}
            className={`flex-1 px-6 py-3 rounded-2xl font-semibold transition-all ${
              activeTab === 'available'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-100'
                : 'text-slate-600 hover:text-orange-500'
            }`}
          >
            Available Pets ({pets.length})
          </button>
          <button
            onClick={() => setActiveTab('booked')}
            className={`flex-1 px-6 py-3 rounded-2xl font-semibold transition-all ${
              activeTab === 'booked'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-100'
                : 'text-slate-600 hover:text-blue-500'
            }`}
          >
            Booked Pets ({bookedPets.length})
          </button>
          <button
            onClick={() => setActiveTab('trail')}
            className={`flex-1 px-6 py-3 rounded-2xl font-semibold transition-all ${
              activeTab === 'trail'
                ? 'bg-green-500 text-white shadow-lg shadow-green-100'
                : 'text-slate-600 hover:text-green-500'
            }`}
          >
            Trail Animals ({trailAnimals.length})
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Register a New Pet</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Buster" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Type</label>
                  <select name="type" value={formData.type} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none">
                    <option value={PetType.DOG}>Dog</option>
                    <option value={PetType.CAT}>Cat</option>
                    <option value={PetType.RABBIT}>Rabbit</option>
                    <option value={PetType.OTHER}>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Breed</label>
                  <input required name="breed" value={formData.breed} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Labrador" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none">
                    <option value={Gender.MALE}>Male</option>
                    <option value={Gender.FEMALE}>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Color</label>
                  <input required name="color" value={formData.color} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Black and White" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Age</label>
                  <input required name="age" value={formData.age} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. 6 months" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Pet Photo</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                />
                {formData.imageFile && (
                  <p className="mt-2 text-xs text-slate-600">
                    Selected: {formData.imageFile.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none"
                  placeholder="Describe the pet's personality, needs, and ideal home..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)} 
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-100"
                >
                  Add Pet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Display Available, Booked Pets or Trail Animals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activeTab === 'trail' ? (
          trailAnimals.map(animal => (
            <div key={animal._id} className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow">
              {animal.image && (
                <div className="h-48 bg-slate-100">
                  <img 
                    src={`http://localhost:5000/uploads/${animal.image}`} 
                    alt={animal.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-slate-800">{animal.name}</h4>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    animal.status === 'In Shelter' ? 'bg-blue-100 text-blue-700' :
                    animal.status === 'Available for Adoption' ? 'bg-green-100 text-green-700' :
                    animal.status === 'In Foster Care' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {animal.status}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-slate-600">
                  <p><span className="font-semibold">Type:</span> {animal.type}</p>
                  <p><span className="font-semibold">Breed:</span> {animal.breed}</p>
                  <p><span className="font-semibold">Gender:</span> {animal.gender}</p>
                  <p><span className="font-semibold">Age:</span> {animal.age}</p>
                  <p><span className="font-semibold">Location:</span> {animal.location}</p>
                  <p><span className="font-semibold">Health:</span> 
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      animal.healthStatus === 'Healthy' ? 'bg-green-100 text-green-700' :
                      animal.healthStatus === 'Needs Medical Care' ? 'bg-red-100 text-red-700' :
                      animal.healthStatus === 'In Treatment' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {animal.healthStatus}
                    </span>
                  </p>
                </div>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2">{animal.description}</p>
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-400">
                    Rescued: {new Date(animal.rescueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          (activeTab === 'available' ? pets : bookedPets).map(pet => (
            <div key={pet.id} className="relative">
              <PetCard 
                pet={pet} 
                role={UserRole.ADMIN} 
                onDelete={handleDelete}
              />
              {activeTab === 'booked' && pet.bookedBy && (
                <div className="mt-3 p-3 bg-blue-50 rounded-xl">
                  <p className="text-xs font-semibold text-blue-800 mb-1">Booked by:</p>
                  <p className="text-xs text-blue-600">
                    {(pet as any).bookedBy?.name || 'Customer'}
                  </p>
                  {(pet as any).bookedBy?.email && (
                    <p className="text-xs text-blue-500">
                      {(pet as any).bookedBy.email}
                    </p>
                  )}
                  {(pet as any).bookedBy?.phone && (
                    <p className="text-xs text-blue-500">
                      {(pet as any).bookedBy.phone}
                    </p>
                  )}
                  {pet.bookedAt && (
                    <p className="text-xs text-blue-400 mt-1">
                      Booked: {new Date(pet.bookedAt).toLocaleDateString()}
                    </p>
                  )}
                  <button
                    onClick={() => handleApproveAdoption(pet.id)}
                    className="mt-3 w-full px-3 py-2 bg-green-500 text-white text-xs font-bold rounded-xl hover:bg-green-600 transition-colors"
                  >
                    Approve Adoption
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {(activeTab === 'available' && pets.length === 0) && (
        <div className="text-center py-12">
          <div className="text-slate-400 mb-4">
            {ICONS.Dog('w-16 h-16 mx-auto')}
          </div>
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No available pets</h3>
          <p className="text-slate-500 mb-4">Add your first pet to get started!</p>
          <button 
            onClick={() => setIsAdding(true)}
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold transition-all"
          >
            {ICONS.Plus('w-5 h-5')} Add Your First Pet
          </button>
        </div>
      )}

      {isAddingTrail && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Register Trail Animal</h3>
              <button onClick={() => setIsAddingTrail(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleTrailSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Name</label>
                  <input required name="name" value={trailFormData.name} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g. Buddy" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Type</label>
                  <select required name="type" value={trailFormData.type} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Breed</label>
                  <input required name="breed" value={trailFormData.breed} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g. Mixed Breed" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Gender</label>
                  <select required name="gender" value={trailFormData.gender} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Color</label>
                  <input required name="color" value={trailFormData.color} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g. Brown" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Age</label>
                  <input required name="age" value={trailFormData.age} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g. 2 years" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Rescue Location</label>
                <input required name="location" value={trailFormData.location} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g. Main Street, Downtown" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Health Status</label>
                  <select required name="healthStatus" value={trailFormData.healthStatus} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
                    <option value="Healthy">Healthy</option>
                    <option value="Needs Medical Care">Needs Medical Care</option>
                    <option value="In Treatment">In Treatment</option>
                    <option value="Recovering">Recovering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Status</label>
                  <select required name="status" value={trailFormData.status} onChange={handleTrailInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
                    <option value="In Shelter">In Shelter</option>
                    <option value="In Foster Care">In Foster Care</option>
                    <option value="Available for Adoption">Available for Adoption</option>
                    <option value="Adopted">Adopted</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Animal Photo</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleTrailFileChange}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                />
                {trailFormData.imageFile && (
                  <p className="mt-2 text-xs text-slate-600">
                    Selected: {trailFormData.imageFile.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Description</label>
                <textarea 
                  name="description"
                  value={trailFormData.description}
                  onChange={handleTrailInputChange}
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none resize-none"
                  placeholder="Describe the animal's condition, temperament, and rescue story..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Additional Notes</label>
                <textarea 
                  name="notes"
                  value={trailFormData.notes}
                  onChange={handleTrailInputChange}
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none resize-none"
                  placeholder="Any additional information about the rescue or care needed..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsAddingTrail(false)} 
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-6 py-3 bg-green-500 text-white rounded-2xl font-bold hover:bg-green-600 shadow-lg shadow-green-100"
                >
                  Register Trail Animal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {(activeTab === 'trail' && trailAnimals.length === 0) && (
        <div className="text-center py-12">
          <div className="text-slate-400 mb-4">
            {ICONS.Heart('w-16 h-16 mx-auto')}
          </div>
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No trail animals</h3>
          <p className="text-slate-500">When you rescue animals from roadside, they'll appear here with their rescue details.</p>
        </div>
      )}
    </div>
  );
};

export default AdminPortal;
