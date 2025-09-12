export interface User {
  name: string;
  role: 'pet-owner' | 'veterinarian' | 'shelter';
}

export interface PetProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

export interface AdoptablePet {
  id: number;
  name: string;
  type: string;
  breed: string;
  age: string;
  image: string;
  description: string;
}

export interface Veterinarian {
  id: number;
  name: string;
  specialization: string;
  experience: string;
  contact: string;
  email: string;
  image: string;
  availableSlots: string[];
  bookedSlots: string[];
}

export interface EmergencyContact {
  name: string;
  phone: string;
  address: string;
}

export interface PetCareGuide {
  title: string;
  category: string;
  content: string;
}

export interface ShelterEvent {
  title: string;
  date: string;
  description: string;
}

export interface SuccessStory {
  petName: string;
  adopter: string;
  story: string;
  image: string;
}