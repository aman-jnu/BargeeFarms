import React from 'react';
import { Page } from '../types';
import { Leaf } from 'lucide-react';

interface HeaderProps {
  currentPage: Page;
  onNavClick: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavClick }) => {
  const navLinks = [
    { name: 'Home', page: Page.Home },
    { name: 'About', page: Page.About },
    { name: 'Solutions', page: Page.Solutions },
    { name: 'News', page: Page.News },
    { name: 'Contact Us', page: Page.ContactUs },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavClick(Page.Home)}>
            <Leaf className="h-8 w-8 text-brand-green" />
            <span className="ml-2 text-2xl font-bold text-brand-dark">BargeeFarms</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (link.page) {
                    onNavClick(link.page);
                  }
                }}
                className={`text-base font-medium transition-colors duration-200 ${
                  currentPage === link.page
                    ? 'text-brand-green border-b-2 border-brand-green'
                    : 'text-brand-gray hover:text-brand-dark'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <button 
              onClick={() => onNavClick(Page.ContactUs)}
              className="bg-brand-green text-white px-4 py-2 rounded-md hover:bg-brand-dark-green transition-colors duration-300">
              Contact Sales
            </button>
          </div>  
        </div>
      </div>
    </header>
  );
};

export default Header;
