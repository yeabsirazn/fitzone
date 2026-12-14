
import { programs, trainers } from '../data/data.js';

// Initial Mock Members
const initialMembers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+251 911 111 111',
    membership: 'Premium',
    status: 'Active',
    joinDate: 'Oct 1, 2026',
  },
  {
    id: 2,
    name: 'Sarah Smith',
    email: 'sarah@example.com',
    phone: '+251 911 222 222',
    membership: 'Standard',
    status: 'Active',
    joinDate: 'Sep 15, 2026',
  },
  {
    id: 3,
    name: 'Daniel Brown',
    email: 'daniel@example.com',
    phone: '+251 911 333 333',
    membership: 'Basic',
    status: 'Active',
    joinDate: 'Oct 5, 2026',
  },
];

const initialSettings = {
  gymName: 'FitZone',
  phone: '+251 911 123 456',
  email: 'info@fitzone.com',
  address: 'Addis Ababa, Ethiopia',
  hours: 'Mon - Fri: 6:00 AM - 10:00 PM',
};

// Helper to get data from localStorage or fallback to initial
export const getData = (key, initialData) => {
  try {
    const stored = localStorage.getItem(key);

    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(initialData)) {
        if (Array.isArray(parsed)) return parsed;
      } else if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { ...initialData, ...parsed };
      }
    }

    localStorage.setItem(key, JSON.stringify(initialData));
  } catch (error) {
    console.error(`Unable to read or initialize localStorage key "${key}".`, error);
  }

  return initialData;
};

export const setData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Unable to save localStorage key "${key}".`, error);
    return false;
  }
};

// Getters and Setters for each entity
const uniqueIdList = (items) => {
  if (!Array.isArray(items)) return [];
  const used = new Set();
  return items.filter((item) => item && typeof item === 'object').map((item, index) => {
    let id = item.id;
    if (id === null || id === undefined || used.has(String(id))) id = `recovered-${index}-${Date.now()}`;
    used.add(String(id));
    return { ...item, id };
  });
};

export const getStoredPrograms = () =>
  uniqueIdList(getData('fitzone_programs', programs)).filter((item) => typeof item.name === 'string');
export const setStoredPrograms = (data) => setData('fitzone_programs', data);

export const getStoredTrainers = () =>
  uniqueIdList(getData('fitzone_trainers', trainers)).filter((item) => typeof item.name === 'string');
export const setStoredTrainers = (data) => setData('fitzone_trainers', data);

export const getStoredMembers = () =>
  uniqueIdList(getData('fitzone_members', initialMembers)).filter((item) => typeof item.name === 'string');
export const setStoredMembers = (data) => setData('fitzone_members', data);

export const getStoredMessages = () =>
  uniqueIdList(getData('fitzone_messages', [])).map((message) => ({
    ...message,
    name: String(message.name || 'Unknown sender'),
    email: String(message.email || ''),
    phone: String(message.phone || ''),
    message: String(message.message || ''),
    status: message.status === 'Read' ? 'Read' : 'Unread',
  }));
export const setStoredMessages = (data) => setData('fitzone_messages', data);

export const getStoredSettings = () => getData('fitzone_settings', initialSettings);
export const setStoredSettings = (data) => setData('fitzone_settings', data);

export const isAdminLoggedIn = () =>
  localStorage.getItem('fitzone_admin') === 'true';

export const setAdminLoggedIn = (status) => {
  if (status) {
    localStorage.setItem('fitzone_admin', 'true');
  } else {
    localStorage.removeItem('fitzone_admin');
  }
};
