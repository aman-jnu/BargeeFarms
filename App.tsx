import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FarmerDashboard from './pages/FarmerDashboard';
import BusinessDashboard from './pages/BusinessDashboard';
import ColdStorageMapPage from './pages/ColdStorageMapPage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import NewsPage from './pages/NewsPage';
import ContactUsPage from './pages/ContactUsPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const handleNavClick = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderContent = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage onNavigate={handleNavClick} />;
      case Page.FarmerDashboard:
        return <FarmerDashboard />;
      case Page.BusinessDashboard:
        return <BusinessDashboard />;
      case Page.ColdStorage:
        return <ColdStorageMapPage />;
      case Page.About:
        return <AboutPage />;
      case Page.Solutions:
        return <SolutionsPage onNavigate={handleNavClick} />;
      case Page.News:
        return <NewsPage />;
      case Page.ContactUs:
        return <ContactUsPage />;
      default:
        return <HomePage onNavigate={handleNavClick} />;
    }
  };

  return (
    <div className="bg-brand-light-gray min-h-screen flex flex-col font-sans text-brand-dark">
      <Header currentPage={currentPage} onNavClick={handleNavClick} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavClick={handleNavClick} />
    </div>
  );
};

export default App;
