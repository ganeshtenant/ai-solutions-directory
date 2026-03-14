import { Company, UserPreferences } from '../types/index';

const COMPANIES_KEY = 'ai_companies';
const PREFERENCES_KEY = 'user_preferences';

export const storage = {
  companies: {
    getAll: (): Company[] => {
      try {
        const data = localStorage.getItem(COMPANIES_KEY);
        return data ? JSON.parse(data) : [];
      } catch (error) {
        console.error('Error reading companies from storage:', error);
        return [];
      }
    },

    save: (companies: Company[]): void => {
      try {
        localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
      } catch (error) {
        console.error('Error saving companies to storage:', error);
      }
    },

    add: (company: Company): void => {
      const companies = storage.companies.getAll();
      const exists = companies.some(c => c.id === company.id);
      if (!exists) {
        companies.push(company);
        storage.companies.save(companies);
      }
    },

    update: (id: string, updates: Partial<Company>): void => {
      const companies = storage.companies.getAll();
      const index = companies.findIndex(c => c.id === id);
      if (index !== -1) {
        companies[index] = { ...companies[index], ...updates };
        storage.companies.save(companies);
      }
    },

    delete: (id: string): void => {
      const companies = storage.companies.getAll();
      const filtered = companies.filter(c => c.id !== id);
      storage.companies.save(filtered);
    },

    clear: (): void => {
      localStorage.removeItem(COMPANIES_KEY);
    },
  },

  preferences: {
    get: (): UserPreferences => {
      try {
        const data = localStorage.getItem(PREFERENCES_KEY);
        return data
          ? JSON.parse(data)
          : {
              lastSelectedCategory: '',
              lastSearchTerm: '',
            };
      } catch (error) {
        console.error('Error reading preferences from storage:', error);
        return {
          lastSelectedCategory: '',
          lastSearchTerm: '',
        };
      }
    },

    save: (preferences: UserPreferences): void => {
      try {
        localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
      } catch (error) {
        console.error('Error saving preferences to storage:', error);
      }
    },

    update: (updates: Partial<UserPreferences>): void => {
      const current = storage.preferences.get();
      storage.preferences.save({ ...current, ...updates });
    },

    clear: (): void => {
      localStorage.removeItem(PREFERENCES_KEY);
    },
  },
};