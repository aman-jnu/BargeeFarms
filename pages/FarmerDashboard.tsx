import React from 'react';
import DashboardCard from '../components/DashboardCard';
import AnalyticsChart from '../components/AnalyticsChart';
import OrderTable from '../components/OrderTable';
import { FARMER_ORDERS, FARMER_SALES_DATA } from '../constants';
import { DollarSign, Package, Truck } from 'lucide-react';

const FarmerDashboard: React.FC = () => {
  const totalRevenue = FARMER_ORDERS.filter(o => o.status === 'Delivered').reduce((acc, order) => acc + order.price, 0);
  const pendingShipments = FARMER_ORDERS.filter(o => o.status === 'Pending' || o.status === 'Shipped').length;
  
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Farmer Dashboard</h1>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard 
          title="Total Revenue" 
          value={`₹${totalRevenue.toFixed(2)}`} 
          icon={<DollarSign className="w-6 h-6 text-white" />}
          color="bg-green-500"
        />
        <DashboardCard 
          title="Total Orders" 
          value={FARMER_ORDERS.length.toString()} 
          icon={<Package className="w-6 h-6 text-white" />}
          color="bg-blue-500"
        />
        <DashboardCard 
          title="Pending Shipments" 
          value={pendingShipments.toString()} 
          icon={<Truck className="w-6 h-6 text-white" />}
          color="bg-yellow-500"
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <OrderTable orders={FARMER_ORDERS} title="Recent Orders" />
        </div>
        <div className="lg:col-span-1">
          <AnalyticsChart type="line" data={FARMER_SALES_DATA} title="Monthly Sales Trend" />
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;