export interface Cheat {
  code: string;
  description: string;
  effect: string;
}

export interface Secret {
  title: string;
  description: string;
  image?: string;
}

export interface Location {
  name: string;
  coordinates?: string;
  description: string;
  image?: string;
}

export interface Game {
  id: string;
  title: string;
  year: number;
  genre: string;
  rating: number; // 0-5
  tags: string[];
  coverImage: string;
  cheats: Cheat[];
  secrets: Secret[];
  locations: Location[];
}

export type TabType = 'cheats' | 'secrets' | 'locations';

export interface FilterState {
  genre: string | null;
  year: number | null;
  rating: number | null;
}