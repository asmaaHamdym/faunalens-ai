import { User, HistoryItem, AnimalData } from "../types";

// Simulating a backend with LocalStorage for the purpose of this demo
const USER_KEY = 'faunalens_user';
const HISTORY_KEY_PREFIX = 'faunalens_history_';

export const loginUser = (email: string, name: string): User => {
  const user = { email, name };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
};

export const logoutUser = (): void => {
  localStorage.removeItem(USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const saveToHistory = (userEmail: string, data: AnimalData, image: string) => {
  const key = `${HISTORY_KEY_PREFIX}${userEmail}`;
  const currentHistory: HistoryItem[] = JSON.parse(localStorage.getItem(key) || '[]');
  
  const newItem: HistoryItem = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    species: data.species,
    thumbnail: image,
    data: data
  };

  // Keep last 20 items
  const updatedHistory = [newItem, ...currentHistory].slice(0, 20);
  localStorage.setItem(key, JSON.stringify(updatedHistory));
};

export const getHistory = (userEmail: string): HistoryItem[] => {
  const key = `${HISTORY_KEY_PREFIX}${userEmail}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
};