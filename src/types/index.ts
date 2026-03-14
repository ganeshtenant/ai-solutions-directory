export interface Company {
  id: string;
  title: string;
  description: string;
  foundingYear: number;
  extendedDescription: string;
  products: string[];
  category: string;
}

export interface UserPreferences {
  lastSelectedCategory: string;
  lastSearchTerm: string;
}