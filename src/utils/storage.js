import { stats, popularPrograms, categories, programs, features, trainers, pricingPlans, testimonials, values } from '../data/data.js';

// Initial Mock Members
const initialMembers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+251 911 111 111', membership: 'Premium', status: 'Active', joinDate: 'Oct 1, 2026' },
  { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', phone: '+251 911 222 222', membership: 'Standard', status: 'Active', joinDate: 'Sep 15, 2026' },
  { id: 3, name: 'Daniel Brown', email: 'daniel@example.com', phone: '+251 911 333 333', membership: 'Basic', status: 'Active', joinDate: 'Oct 5, 2026' },
];

const initialSettings = {
  gymName: 'FitZone',
  phone: '+251 911 123 456',
  email: 'info@fitzone.com',
  address: '📍 Addis Ababa, Ethiopia',
  hours: 'Mon - Fri: 6:00 AM - 10:00 PM',
};

// Helper to get data from localStorage or fallback to initial
export const getData = (key, initialData) => {
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing local storage data for', key);
    }
  }
  // Initialize localStorage if empty
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

export const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Getters and Setters for each entity
export const getStoredPrograms = () => getData('fitzone_programs', programs);
export const setStoredPrograms = (data) => setData('fitzone_programs', data);

export const getStoredTrainers = () => getData('fitzone_trainers', trainers);
export const setStoredTrainers = (data) => setData('fitzone_trainers', data);

export const getStoredMembers = () => getData('fitzone_members', initialMembers);
export const setStoredMembers = (data) => setData('fitzone_members', data);

export const getStoredMessages = () => getData('fitzone_messages', []);
export const setStoredMessages = (data) => setData('fitzone_messages', data);

export const getStoredSettings = () => getData('fitzone_settings', initialSettings);
export const setStoredSettings = (data) => setData('fitzone_settings', data);

export const isAdminLoggedIn = () => localStorage.getItem('fitzone_admin') === 'true';
export const setAdminLoggedIn = (status) => {
  if (status) {
    localStorage.setItem('fitzone_admin', 'true');
  } else {
    localStorage.removeItem('fitzone_admin');
  }
};
