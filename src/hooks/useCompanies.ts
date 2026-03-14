import { useState, useEffect, useMemo } from 'react';
import { Company } from '../types/index';
import { storage } from '../utils/storage';
import { initializeSeedData } from '../utils/seedData';

export const useCompanies = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadCompanies = () => {
      try {
        initializeSeedData();
        const storedCompanies = storage.companies.getAll();
        setCompanies(storedCompanies);
        
        const preferences = storage.preferences.get();
        setSearchTerm(preferences.lastSearchTerm);
        setSelectedCategory(preferences.lastSelectedCategory);
      } catch (error) {
        console.error('Error loading companies:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCompanies();
  }, []);

  useEffect(() => {
    storage.preferences.update({
      lastSearchTerm: searchTerm,
      lastSelectedCategory: selectedCategory,
    });
  }, [searchTerm, selectedCategory]);

  const categories = useMemo(() => {
    const categorySet = new Set(companies.map(company => company.category));
    return Array.from(categorySet).sort();
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    return companies.filter(company => {
      const matchesSearch = searchTerm === '' || 
        company.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.extendedDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.products.some(product => 
          product.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesCategory = selectedCategory === '' || 
        company.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [companies, searchTerm, selectedCategory]);

  const addCompany = (company: Company) => {
    storage.companies.add(company);
    setCompanies(storage.companies.getAll());
  };

  const updateCompany = (id: string, updates: Partial<Company>) => {
    storage.companies.update(id, updates);
    setCompanies(storage.companies.getAll());
  };

  const deleteCompany = (id: string) => {
    storage.companies.delete(id);
    setCompanies(storage.companies.getAll());
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const clearCategory = () => {
    setSelectedCategory('');
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
  };

  return {
    companies: filteredCompanies,
    allCompanies: companies,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    isLoading,
    addCompany,
    updateCompany,
    deleteCompany,
    clearSearch,
    clearCategory,
    clearAllFilters,
  };
};