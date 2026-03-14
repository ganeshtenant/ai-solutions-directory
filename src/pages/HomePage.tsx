import React from 'react';
import { Header } from '../components/Header';
import { CompanyGrid } from '../components/CompanyGrid';
import { CompanyModal } from '../components/CompanyModal';
import { Footer } from '../components/Footer';
import { useCompanies } from '../hooks/useCompanies';
import { useModal } from '../hooks/useModal';
import { Company } from '../types/index';

export const HomePage: React.FC = () => {
  const {
    companies,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    isLoading,
    clearAllFilters,
  } = useCompanies();

  const { isOpen, modalData, openModal, closeModal } = useModal();

  const handleCompanyClick = (company: Company) => {
    openModal(company);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
        onClearFilters={clearAllFilters}
      />

      <main>
        <CompanyGrid
          companies={companies}
          onCompanyClick={handleCompanyClick}
          isLoading={isLoading}
        />
      </main>

      <Footer />

      <CompanyModal
        company={modalData}
        isOpen={isOpen}
        onClose={closeModal}
      />
    </div>
  );
};