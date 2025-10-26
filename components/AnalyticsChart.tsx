
import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { MonthlySales, SpendByCategory } from '../types';

interface AnalyticsChartProps {
  type: 'line' | 'pie';
  data: MonthlySales[] | SpendByCategory[];
  title: string;
}

const COLORS = ['#22C55E', '#16A34A', '#84CC16', '#4ADE80'];

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ type, data, title }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <h3 className="text-lg font-semibold text-brand-dark mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'line' ? (
          <LineChart data={data as MonthlySales[]} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#22C55E" strokeWidth={2} activeDot={{ r: 8 }} />
          </LineChart>
        ) : (
          <PieChart>
            <Pie
              data={data as SpendByCategory[]}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {(data as SpendByCategory[]).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsChart;
