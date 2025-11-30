// Mock API service - replace with real API endpoints
export const api = {
  // Authentication APIs
  login: async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (user) {
      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token: 'mock-jwt-token'
      };
    }
    throw new Error('Invalid email or password');
  },

  signup: async (name: string, email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if user already exists
    if (users.find((u: any) => u.email === email)) {
      throw new Error('User already exists with this email');
    }
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    return {
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      },
      token: 'mock-jwt-token'
    };
  },

  logout: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  },

  // Get all registered users (for admin purposes)
  getUsers: async () => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return users.map((u: any) => ({ id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt }));
  },
  // Dashboard APIs
  getDashboardData: async (storeId: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      kpiMetrics: {
        totalRevenue: Math.floor(Math.random() * 100000) + 50000,
        totalOrders: Math.floor(Math.random() * 1000) + 500,
        averageOrderValue: Math.floor(Math.random() * 100) + 50,
        newCustomers: Math.floor(Math.random() * 100) + 20,
        lowStockItems: Math.floor(Math.random() * 10) + 2
      },
      salesData: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        revenue: Math.floor(Math.random() * 5000) + 1000,
        orders: Math.floor(Math.random() * 50) + 10
      }))
    };
  },

  // Inventory APIs
  getInventoryData: async (storeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      products: Array.from({ length: 20 }, (_, i) => ({
        id: `product-${i + 1}`,
        name: `Product ${i + 1}`,
        stock: Math.floor(Math.random() * 100),
        sales: Math.floor(Math.random() * 200) + 50,
        price: Math.floor(Math.random() * 100) + 20,
        category: ['Electronics', 'Clothing', 'Home', 'Sports'][Math.floor(Math.random() * 4)]
      })),
      lowStockAlerts: Math.floor(Math.random() * 5) + 1
    };
  },

  // Orders APIs
  getOrdersData: async (storeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const statuses = ['pending', 'completed', 'cancelled'];
    return {
      orders: Array.from({ length: 50 }, (_, i) => ({
        id: `ORD-${1000 + i}`,
        customer: `Customer ${i + 1}`,
        total: Math.floor(Math.random() * 500) + 50,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        items: Math.floor(Math.random() * 5) + 1
      }))
    };
  },

  // Customers APIs
  getCustomersData: async (storeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 350));
    
    const segments = ['new', 'loyal', 'vip'];
    return {
      customers: Array.from({ length: 100 }, (_, i) => ({
        id: `customer-${i + 1}`,
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
        totalSpent: Math.floor(Math.random() * 2000) + 100,
        orders: Math.floor(Math.random() * 20) + 1,
        segment: segments[Math.floor(Math.random() * segments.length)],
        joinDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
      }))
    };
  },

  // Stores APIs
  getStoresData: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      stores: [
        {
          id: 'store-1',
          name: 'Downtown Store',
          location: 'New York, NY',
          revenue: 125000,
          orders: 850,
          customers: 320
        },
        {
          id: 'store-2',
          name: 'Mall Location',
          location: 'Los Angeles, CA',
          revenue: 98000,
          orders: 720,
          customers: 280
        },
        {
          id: 'store-3',
          name: 'Suburban Branch',
          location: 'Chicago, IL',
          revenue: 87000,
          orders: 650,
          customers: 250
        }
      ]
    };
  },

  // Analytics APIs
  getAnalyticsData: async (storeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      revenueForecasting: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i, 1).toLocaleDateString('en-US', { month: 'short' }),
        actual: i < 6 ? Math.floor(Math.random() * 20000) + 10000 : null,
        forecast: Math.floor(Math.random() * 25000) + 12000
      })),
      customerInsights: {
        totalCustomers: Math.floor(Math.random() * 1000) + 500,
        newCustomers: Math.floor(Math.random() * 100) + 50,
        returningCustomers: Math.floor(Math.random() * 200) + 100,
        averageLifetimeValue: Math.floor(Math.random() * 1000) + 500
      }
    };
  }
};

// Real API integration example (commented out)
/*
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const realApi = {
  getDashboardData: async (storeId: string) => {
    const response = await fetch(`${API_BASE_URL}/dashboard/${storeId}`);
    if (!response.ok) throw new Error('Failed to fetch dashboard data');
    return response.json();
  },
  
  getInventoryData: async (storeId: string) => {
    const response = await fetch(`${API_BASE_URL}/inventory/${storeId}`);
    if (!response.ok) throw new Error('Failed to fetch inventory data');
    return response.json();
  }
  // ... other API methods
};
*/