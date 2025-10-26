import React from 'react';
import { Page } from '../types';
import { ArrowRight, BarChart3, HardHat, PackageCheck, Store } from 'lucide-react';
import smilingfarmer from '../asset/img/smilingfarmer.jpg';
interface SolutionsPageProps {
  onNavigate: (page: Page) => void;
}

const SolutionCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 p-3 bg-brand-green text-white rounded-full">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-lg text-brand-dark">{title}</h4>
      <p className="text-brand-gray">{description}</p>
    </div>
  </div>
);

const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-brand-light-gray py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Solutions for Every Link in the Chain</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mt-4 text-brand-gray">Whether you're a farmer planting seeds or a business stocking shelves, our platform is built to help you thrive.</p>
        </div>
      </section>

      {/* For Farmers Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <span className="text-brand-green font-semibold">FOR FARMERS</span>
              <h2 className="text-3xl font-bold text-brand-dark mt-2 mb-4">Grow Your Business, Not Just Your Crops</h2>
              <p className="text-brand-gray mb-8">Gain direct access to a wider market of buyers, secure better prices, and manage your operations with powerful, easy-to-use tools. We handle the logistics so you can focus on what you do best.</p>
              <div className="space-y-6">
                <SolutionCard icon={<Store size={24}/>} title="Direct Market Access" description="Connect with hundreds of verified businesses looking for fresh produce, cutting out costly middlemen."/>
                <SolutionCard icon={<BarChart3 size={24}/>} title="Sales Analytics" description="Track your revenue, order history, and best-selling products through an intuitive dashboard."/>
                <SolutionCard icon={<PackageCheck size={24}/>} title="Simplified Order Management" description="Receive and manage orders, update shipment statuses, and communicate with buyers all in one place."/>
              </div>
               <button onClick={() => onNavigate(Page.FarmerDashboard)} className="mt-8 bg-brand-green text-white font-bold py-3 px-6 rounded-md hover:bg-brand-dark-green transition-colors flex items-center">
                Go to Farmer Dashboard <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
            </div>
            <div className="order-1 md:order-2">
                <img src={smilingfarmer} alt="Farmer smiling" className="rounded-lg shadow-xl w-full h-auto object-cover"/>
            </div>
          </div>
        </div>
      </section>

      {/* For Businesses Section */}
       <section className="py-16 bg-brand-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
                <img src="https://picsum.photos/seed/business/600/450" alt="Fresh produce in a market" className="rounded-lg shadow-xl w-full h-auto object-cover"/>
            </div>
            <div>
              <span className="text-brand-green font-semibold">FOR BUSINESSES</span>
              <h2 className="text-3xl font-bold text-brand-dark mt-2 mb-4">Source with Confidence and Transparency</h2>
              <p className="text-brand-gray mb-8">Access a reliable supply of high-quality, fresh produce directly from the source. Our platform provides the traceability you need and the efficiency you demand.</p>
              <div className="space-y-6">
                <SolutionCard icon={<HardHat size={24}/>} title="Verified Farmer Network" description="Source from a curated network of farmers who meet our high standards for quality and sustainable practices."/>
                <SolutionCard icon={<BarChart3 size={24}/>} title="Spend Analytics" description="Monitor your procurement costs, track spending by category, and identify opportunities for savings."/>
                <SolutionCard icon={<PackageCheck size={24}/>} title="Real-Time Order Tracking" description="Follow your orders from the farm to your facility, with real-time updates and transparent delivery estimates."/>
              </div>
               <button onClick={() => onNavigate(Page.BusinessDashboard)} className="mt-8 bg-brand-green text-white font-bold py-3 px-6 rounded-md hover:bg-brand-dark-green transition-colors flex items-center">
                Go to Business Dashboard <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;
