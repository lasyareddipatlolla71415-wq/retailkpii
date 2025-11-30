import React, { useState } from 'react';
import { useStoreData } from '../hooks/useStoreData';
import { SalesChart } from '../components/SalesChart';
import { RevenueForecasting } from '../components/RevenueForecasting';
import { CustomerInsights } from '../components/CustomerInsights';

export const Analytics: React.FC = () => {
  const [selectedStoreId, setSelectedStoreId] = useState('store-1');
  const { salesData, customers, stores } = useStoreData(selectedStoreId);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SalesChart data={salesData} title="Sales Overview" />
        <RevenueForecasting salesData={salesData} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CustomerInsights customers={customers} />
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Revenue Trends</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>This Month</span>
              <span className="font-semibold text-green-600">+12.5%</span>
            </div>
            <div className="flex justify-between">
              <span>Last Month</span>
              <span className="font-semibold text-blue-600">+8.2%</span>
            </div>
            <div className="flex justify-between">
              <span>YoY Growth</span>
              <span className="font-semibold text-purple-600">+24.1%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};