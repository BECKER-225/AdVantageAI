
export enum BusinessSector {
  TECH = 'Technologie & Startups',
  FOOD = 'Restauration & Boissons',
  BEAUTY = 'Beauté & Bien-être',
  REAL_ESTATE = 'Immobilier',
  FASHION = 'Mode & Luxe',
  EDUCATION = 'Éducation',
  SERVICES = 'Services Professionnels',
  AUTOMOTIVE = 'Automobile'
}

export enum VisualStyle {
  MODERN = 'Moderne & Épuré',
  LUXURIOUS = 'Luxueux & Haut de Gamme',
  MINIMALIST = 'Minimaliste',
  FUN = 'Amusant & Vibrant',
  CORPORATE = 'Professionnel & Corporate'
}

export interface EditorElement {
  id: string;
  type: 'text' | 'image' | 'icon' | 'logo';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  content?: string; // Pour le texte
  src?: string; // Pour les images/logos
  fontSize?: number;
  color?: string;
  fontFamily?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
}

export interface PosterData {
  id: string;
  originalPrompt: string;
  optimizedPrompt: string;
  sector: BusinessSector;
  style: VisualStyle;
  format: string;
  imageUrl: string;
  slogan: string;
  marketingCopy: string;
  hashtags: string[];
  elements?: EditorElement[]; // Éléments personnalisés ajoutés dans l'éditeur
  createdAt: number;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  credits: number;
  plan: 'Gratuit' | 'Premium' | 'Pro';
}
