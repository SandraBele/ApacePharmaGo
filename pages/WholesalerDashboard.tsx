import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  Bell, 
  Search,
  Plus,
  TrendingUp,
  DollarSign,
  Package2,
  UserCheck,
  Heart,
  LogOut,
  Menu,
  X,
  Activity
} from 'lucide-react';

// Dashboard Components
import WholesalerOverview from '../components/dashboard/WholesalerOverview';
import ProductCatalog from '../components/dashboard/ProductCatalog';
import OrderManagement from '../components/dashboard/OrderManagement';
import SalesRepManagement from '../components/dashboard/SalesRepManagement';
import AdvertisementManagement from '../components/dashboard/AdvertisementManagement';
import WholesalerSettings from '../components/dashboard/WholesalerSettings';
import RealTimeInventory from '../components/dashboard/RealTimeInventory';
import NotificationCenter from '../components/dashboard/NotificationCenter';

const WholesalerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { getUnreadCount } = useNotifications();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const unreadNotifications = getUnreadCount('wholesaler');

  const navigation = [
    { name: 'Overview', href: '/dashboard/wholesaler', icon: LayoutDashboard, current: location.pathname === '/dashboard/wholesaler' },
    { name: 'Real-Time Inventory', href: '/dashboard/wholesaler/inventory', icon: Activity, current: location.pathname.includes('/inventory') },
    { name: 'Products', href: '/dashboard/wholesaler/products', icon: Package, current: location.pathname.includes('/products') },
    { name: 'Orders', href: '/dashboard/wholesaler/orders', icon: ShoppingCart, current: location.pathname.includes('/orders') },
    { name: 'Notifications', href: '/dashboard/wholesaler/notifications', icon: Bell, current: location.pathname.includes('/notifications'), badge: unreadNotifications },
    { name: 'Sales Reps', href: '/dashboard/wholesaler/sales-reps', icon: Users, current: location.pathname.includes('/sales-reps') },
    { name: 'Advertisements', href: '/dashboard/wholesaler/advertisements', icon: TrendingUp, current: location.pathname.includes('/advertisements') },
    { name: 'Settings', href: '/dashboard/wholesaler/settings', icon: Settings, current: location.pathname.includes('/settings') },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 flex z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <SidebarContent navigation={navigation} user={user} onLogout={handleLogout} />
          </div>
        </div>
      )}

      {/* Static sidebar for desktop */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 shadow-sm">
          <SidebarContent navigation={navigation} user={user} onLogout={handleLogout} />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white border-b border-gray-200 lg:border-none shadow-sm">
          <button
            type="button"
            className="px-4 border-r border-gray-200 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex-1 px-4 flex justify-between items-center">
            <div className="flex-1 flex">
              <div className="w-full flex md:ml-0">
                <div className="relative w-full text-gray-400 focus-within:text-gray-600">
                  <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="search"
                    placeholder="Search products, orders..."
                    className="block w-full h-full pl-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <button className="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
                    {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Routes>
                <Route path="/" element={<WholesalerOverview />} />
                <Route path="/inventory/*" element={<RealTimeInventory />} />
                <Route path="/products/*" element={<ProductCatalog />} />
                <Route path="/orders/*" element={<OrderManagement />} />
                <Route path="/notifications/*" element={<NotificationCenter userRole="wholesaler" />} />
                <Route path="/sales-reps/*" element={<SalesRepManagement />} />
                <Route path="/advertisements/*" element={<AdvertisementManagement />} />
                <Route path="/settings/*" element={<WholesalerSettings />} />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Sidebar Content Component
const SidebarContent: React.FC<{
  navigation: any[];
  user: any;
  onLogout: () => void;
}> = ({ navigation, user, onLogout }) => {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center flex-shrink-0 px-4 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">GoApace</h1>
            <p className="text-xs text-gray-500">Wholesaler Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-5 flex-grow flex flex-col">
        <nav className="flex-1 px-2 space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`${
                item.current
                  ? 'bg-gradient-to-r from-blue-50 to-orange-50 border-r-2 border-blue-600 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              } group flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200`}
            >
              <div className="flex items-center">
                <item.icon
                  className={`${
                    item.current ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'
                  } mr-3 flex-shrink-0 h-6 w-6`}
                />
                {item.name}
              </div>
              {item.badge && item.badge > 0 && (
                <Badge className="bg-red-500 text-white text-xs">
                  {item.badge}
                </Badge>
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* User profile */}
      <div className="flex-shrink-0 border-t border-gray-200 p-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center flex-1 min-w-0">
            <div className="flex-shrink-0">
              <Avatar>
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
                  {user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.company}</p>
            </div>
          </div>
          <div className="flex-shrink-0 ml-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default WholesalerDashboard;
