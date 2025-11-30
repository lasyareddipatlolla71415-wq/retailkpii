import React, { useState } from 'react';
import { useStoreData } from '../hooks/useStoreData';
import { KPICard } from '../components/KPICard';
import { SalesChart } from '../components/SalesChart';
import { TopProducts } from '../components/TopProducts';
import { LowStockAlert } from '../components/LowStockAlert';
import { CustomerInsights } from '../components/CustomerInsights';
import { OrderStatus } from '../components/OrderStatus';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [selectedStoreId, setSelectedStoreId] = useState('store-1');
  const { salesData, products, customers, orders, kpiMetrics, stores } = useStoreData(selectedStoreId);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <select
          value={selectedStoreId}
          onChange={(e) => setSelectedStoreId(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {stores.map((store) => (
            <option key={store.id} value={store.id}>{store.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Revenue" value={`$${kpiMetrics.totalRevenue.toLocaleString()}`} change="+12.5%" changeType="positive" icon={DollarSign} color="bg-green-500" />
        <KPICard title="Total Orders" value={kpiMetrics.totalOrders} change="+8.2%" changeType="positive" icon={ShoppingCart} color="bg-blue-500" />
        <KPICard title="New Customers" value={kpiMetrics.newCustomers} change="+15.3%" changeType="positive" icon={Users} color="bg-indigo-500" />
        <KPICard title="Low Stock Items" value={kpiMetrics.lowStockItems} change="Action needed" changeType="negative" icon={Package} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SalesChart data={salesData} title="Revenue Trend" />
        <TopProducts products={products} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <LowStockAlert products={products} />
        <CustomerInsights customers={customers} />
        <OrderStatus orders={orders} />
      </div>
    </div>
  );
};