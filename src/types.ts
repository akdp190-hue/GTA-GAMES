export interface Cheat {
  id: string;
  name: string;
  code: string;
  platform: 'PS' | 'Xbox' | 'PC' | 'All';
}

export interface CheatCategory {
  id: string;
  name: string; // e.g., "Weapons", "Vehicles", "Money", "Health", "Wanted Level", "Fun"
  cheats: Cheat[];
}

export interface Game {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  coverUrl: string;
  heroUrl: string;
  isTrending?: boolean;
  categories: CheatCategory[];
}

export interface UserProfile {
  handle: string;
  name?: string;
  age?: string;
  country?: string;
  bio?: string;
  avatarId: string;
}
