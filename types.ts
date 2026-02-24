
export enum PetType {
  DOG = 'Dog',
  CAT = 'Cat',
  RABBIT = 'Rabbit',
  OTHER = 'Other'
}

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female'
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  gender: Gender;
  color: string;
  age: string;
  description: string;
  image: string;
  status: 'Available' | 'Booked' | 'Adopted';
  createdAt: number;
  bookedBy?: string;
  bookedAt?: string;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
}

export interface AdoptionNotification {
  id: string;
  petId: string;
  petName: string;
  timestamp: number;
  isRead: boolean;
}
