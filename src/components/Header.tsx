import React from 'react';
import { SiteBranding } from './SiteBranding';
import { SearchBar } from './SearchBar';
import { CategoryFilters } from './CategoryFilters';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  onClearFilters: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  onClearFilters,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6">
          <SiteBranding />
          
          <div className="mt-8 space-y-6">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={onSearchChange}
              onClear={() => onSearchChange('')}
            />
            
            <CategoryFilters
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={onCategoryChange}
              onClearFilters={onClearFilters}
            />
          </div>
        </div>
      </div>
    </header>
  );
};