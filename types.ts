export interface AnimalData {
  species: string;
  scientificName: string;
  commonNames: string[];
  habitat: string;
  location: string;
  features: string[];
  description: string;
  funFact: string;
  dangerLevel: 'Safe' | 'Caution' | 'Dangerous' | 'Unknown';
}

export interface AnalysisResult {
  data: AnimalData | null;
  avatarUrl: string | null;
  uploadedImageUrl: string | null;
}

export interface User {
  email: string;
  name: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  species: string;
  thumbnail: string; // Base64 or avatar URL
  data: AnimalData;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  GENERATING_AVATAR = 'GENERATING_AVATAR',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}