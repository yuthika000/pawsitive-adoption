
import { Pet, PetType, Gender, AdoptionNotification } from '../types';

const STORAGE_KEY = 'pawsitive_pets_db';
const NOTIF_KEY = 'pawsitive_notifs_db';

const initialPets: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    type: PetType.DOG,
    breed: 'Golden Retriever',
    gender: Gender.MALE,
    color: 'Golden',
    age: '2 years',
    description: 'A friendly and energetic golden retriever who loves to play catch and swim.',
    imageUrl: 'https://picsum.photos/seed/dog1/600/400',
    status: 'Available',
    createdAt: Date.now()
  },
  {
    id: '2',
    name: 'Luna',
    type: PetType.CAT,
    breed: 'Siamese',
    gender: Gender.FEMALE,
    color: 'White & Cream',
    age: '1 year',
    description: 'A gentle and vocal Siamese cat who loves to cuddle and nap in the sun.',
    imageUrl: 'https://picsum.photos/seed/cat1/600/400',
    status: 'Available',
    createdAt: Date.now() - 100000
  },
  {
    id: '3',
    name: 'Max',
    type: PetType.DOG,
    breed: 'Beagle',
    gender: Gender.MALE,
    color: 'Tri-color',
    age: '3 years',
    description: 'An adventurous beagle with a sharp nose. Great with children!',
    imageUrl: 'https://picsum.photos/seed/dog2/600/400',
    status: 'Available',
    createdAt: Date.now() - 200000
  }
];

export const mockDb = {
  getPets: (): Pet[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPets));
      return initialPets;
    }
    return JSON.parse(data);
  },

  addPet: (pet: Omit<Pet, 'id' | 'createdAt'>): Pet => {
    const pets = mockDb.getPets();
    const newPet: Pet = {
      ...pet,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    const updatedPets = [newPet, ...pets];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPets));
    return newPet;
  },

  deletePet: (id: string): void => {
    const pets = mockDb.getPets();
    const updatedPets = pets.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPets));
  },

  updatePet: (id: string, updates: Partial<Pet>): Pet | undefined => {
    const pets = mockDb.getPets();
    const index = pets.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    
    pets[index] = { ...pets[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
    return pets[index];
  },

  // Notifications
  getNotifications: (): AdoptionNotification[] => {
    const data = localStorage.getItem(NOTIF_KEY);
    return data ? JSON.parse(data) : [];
  },

  addNotification: (pet: Pet): void => {
    const notifs = mockDb.getNotifications();
    const newNotif: AdoptionNotification = {
      id: Math.random().toString(36).substr(2, 9),
      petId: pet.id,
      petName: pet.name,
      timestamp: Date.now(),
      isRead: false
    };
    localStorage.setItem(NOTIF_KEY, JSON.stringify([newNotif, ...notifs]));
  },

  clearNotifications: (): void => {
    localStorage.removeItem(NOTIF_KEY);
  },

  markAsRead: (id: string): void => {
    const notifs = mockDb.getNotifications();
    const updated = notifs.map(n => n.id === id ? { ...n, isRead: true } : n);
    localStorage.setItem(NOTIF_KEY, JSON.stringify(updated));
  }
};
