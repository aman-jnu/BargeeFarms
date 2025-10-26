import React from 'react';
import DashboardCard from '../components/DashboardCard';
import AnalyticsChart from '../components/AnalyticsChart';
import OrderTable from '../components/OrderTable';
import { BUSINESS_ORDERS, BUSINESS_SPEND_DATA } from '../constants';
import { ShoppingCart, Users, CreditCard } from 'lucide-react';

const BusinessDashboard: React.FC = () => {
  const totalSpend = BUSINESS_ORDERS.reduce((acc, order) => acc + order.price, 0);
  const activeOrders = BUSINESS_ORDERS.filter(o => o.status === 'Pending' || o.status === 'Shipped').length;
  const uniqueFarmers = new Set(BUSINESS_ORDERS.map(o => o.farmer)).size;

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Business Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard 
          title="Total Spend" 
          value={`₹${totalSpend.toFixed(2)}`} 
          icon={<CreditCard className="w-6 h-6 text-white" />}
          color="bg-green-500"
        />
        <DashboardCard 
          title="Active Orders" 
          value={activeOrders.toString()} 
          icon={<ShoppingCart className="w-6 h-6 text-white" />}
          color="bg-blue-500"
        />
        <DashboardCard 
          title="Connected Farmers" 
          value={uniqueFarmers.toString()} 
          icon={<Users className="w-6 h-6 text-white" />}
          color="bg-purple-500"
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <OrderTable orders={BUSINESS_ORDERS} title="Current Orders" />
        </div>
        <div className="lg:col-span-1">
          <AnalyticsChart type="pie" data={BUSINESS_SPEND_DATA} title="Spend by Category" />
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;