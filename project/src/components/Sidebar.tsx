import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  Store, 
  Package, 
  Users, 
  ShoppingCart, 
  TrendingUp,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState<string[]>(['analytics']);
  const location = useLocation();

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: BarChart3,
      href: '/',
      items: []
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: TrendingUp,
      href: '/analytics',
      items: []
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: Package,
      href: '/inventory',
      items: []
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: ShoppingCart,
      href: '/orders',
      items: []
    },
    {
      id: 'stores',
      label: 'Stores',
      icon: Store,
      href: '/stores',
      items: []
    },
    {
      id: 'customers',
      label: 'Customers',
      icon: Users,
      href: '/customers',
      items: []
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      href: '/settings',
      items: []
    }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        w-64 lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            <span className="font-semibold text-gray-900">Retail KPI</span>
          </div>
          <button
            onClick={onToggle}
            className="lg:hidden p-1 rounded-md hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <div key={item.id}>
              <Link
                to={item.href}
                onClick={onToggle}
                className={`w-full flex items-center gap-3 p-2 text-left rounded-lg transition-colors ${
                  location.pathname === item.href 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <item.icon className={`w-5 h-5 ${
                  location.pathname === item.href ? 'text-blue-600' : 'text-gray-600'
                }`} />
                <span>{item.label}</span>
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};