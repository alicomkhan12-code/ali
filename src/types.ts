export interface Shortcut {
  id: string;
  keys: string[];
  name: string;
  description: string;
  category: ShortcutCategory;
}

export type ShortcutCategory = 'Windows' | 'Chrome' | 'Explorer' | 'Dev';

export interface CheatCode {
  id: string;
  code: string;
  description: string;
  game: 'GTAV' | 'GTAIV' | 'GTAVC';
  category: CheatCategory;
  iconType: 'shield' | 'health' | 'wanted_up' | 'wanted_down' | 'vehicle' | 'weapon' | 'ability' | 'weather' | 'gravity' | 'effect';
}

export type CheatCategory = 'Player' | 'Weapons' | 'Vehicles' | 'World';
