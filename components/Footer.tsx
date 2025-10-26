import React from 'react';
import { Leaf, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavClick: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: Page | null) => {
    e.preventDefault();
    if (page) {
      onNavClick(page);
    }
  };

  return (
    <footer className="bg-brand-dark text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Logo and Branding */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
            <div className="flex items-center mb-4">
              <Leaf className="h-8 w-8 text-brand-green" />
              <span className="ml-2 text-xl font-bold">BargeeFarms</span>
            </div>
            <p className="text-sm text-gray-400">Connecting Fields to Futures.</p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold mb-4 tracking-wider uppercase text-sm text-gray-400">Solutions</h3>
            <ul className="space-y-3">
              <li><a href="#" onClick={(e) => handleLinkClick(e, Page.FarmerDashboard)} className="text-gray-300 hover:text-white transition-colors">Farmer</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, Page.BusinessDashboard)} className="text-gray-300 hover:text-white transition-colors">Business</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 tracking-wider uppercase text-sm text-gray-400">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" onClick={(e) => handleLinkClick(e, Page.About)} className="text-gray-300 hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 tracking-wider uppercase text-sm text-gray-400">Quick Links</h3>
            <ul className="space-y-3">
                 <li><a href="#" onClick={(e) => handleLinkClick(e, Page.News)} className="text-gray-300 hover:text-white transition-colors">News</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, Page.ContactUs)} className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="col-span-2 md:col-span-1">
             <h3 className="font-semibold mb-4 tracking-wider uppercase text-sm text-gray-400">Get Started</h3>
             <button 
                onClick={() => onNavClick(Page.ContactUs)}
                className="w-full bg-brand-green text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark-green transition-colors duration-300 text-center">
                Book Discovery Call
             </button>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 text-center md:text-left mb-4 md:mb-0">&copy; {new Date().getFullYear()} BargeeFarms. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
