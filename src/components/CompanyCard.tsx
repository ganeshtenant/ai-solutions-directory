import React from 'react';
import { Company } from '../types/index';

interface CompanyCardProps {
  company: Company;
  onClick: () => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-blue-300 hover:-translate-y-1 group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {company.title}
        </h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
          {company.foundingYear}
        </span>
      </div>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
        {company.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          {company.category}
        </span>
        
        <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
          <span className="text-xs font-medium mr-1">Learn more</span>
          <svg
            className="h-3 w-3 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
      
      {company.products.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-1">
            {company.products.slice(0, 3).map((product, index) => (
              <span
                key={index}
                className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded"
              >
                {product}
              </span>
            ))}
            {company.products.length > 3 && (
              <span className="text-xs text-gray-400">
                +{company.products.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};