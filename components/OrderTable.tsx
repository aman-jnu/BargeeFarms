import React from 'react';
import { Order, OrderStatus } from '../types';

interface OrderTableProps {
  orders: Order[];
  title: string;
}

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case OrderStatus.Delivered:
      return 'bg-green-100 text-green-800';
    case OrderStatus.Shipped:
      return 'bg-blue-100 text-blue-800';
    case OrderStatus.Pending:
      return 'bg-yellow-100 text-yellow-800';
    case OrderStatus.Cancelled:
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const OrderTable: React.FC<OrderTableProps> = ({ orders, title }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
      <h3 className="text-lg font-semibold text-brand-dark mb-4">{title}</h3>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">Order ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">Product</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">Customer/Farmer</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">Amount</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-gray uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-dark">{order.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-gray">{order.product}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-gray">{order.customer || order.farmer}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-gray">₹{order.price.toFixed(2)}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;