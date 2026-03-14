import React from 'react';
import { AboutSection } from './AboutSection';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AboutSection />
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                About
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                AI Solutions Directory is your trusted resource for discovering innovative AI companies and startups. We help business professionals find the right AI partners for their needs.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Categories
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>Large Language Models</li>
                <li>Generative AI</li>
                <li>Computer Vision</li>
                <li>Developer Tools</li>
                <li>Content & Marketing</li>
                <li>Data & Infrastructure</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Contact
              </h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p>For inquiries about listing your AI company:</p>
                <p className="font-medium text-blue-600">hello@aisolutionsdirectory.com</p>
                <p className="mt-4">Follow us for updates on the latest AI innovations and company additions.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © 2024 AI Solutions Directory. All rights reserved.
            </p>
            <div className="mt-4 sm:mt-0 flex space-x-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Submit Company
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};