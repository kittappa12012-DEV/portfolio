export interface Product {
  id: string;
  name: string;
  teluguName: string;
  description: string;
  ingredients: string[];
  pricePerKg: number;
  weightOptions: number[]; // e.g. [500, 1000] grams
  stoneGroundHoursAgo: number;
  freshnessGrade: 'Optimal' | 'Perfect Ferment' | 'Mildly Tart';
  nutritionalFacts: {
    calories: number;
    carbs: string;
    protein: string;
    fat: string;
  };
  features: string[];
  imagePrompt: string;
}

export interface Recipe {
  id: string;
  name: string;
  teluguName: string;
  prepTime: string;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Grandmother Level';
  nostalgicStory: string;
  ammaSecret: string;
  utensilRecommentation: string;
  steps: {
    number: number;
    instruction: string;
    protip?: string;
  }[];
  baseYield: number; // e.g., creates 10 idlis per 500g batter
  yieldUnit: string; // e.g., "Idlis", "Dosas", "Appams"
}

export interface CartItem {
  product: Product;
  selectedWeight: number; // in grams
  quantity: number;
}
