import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FavoritesProvider } from '../contexts/FavoritesContext';
import { useNotifications } from '../contexts/NotificationContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Search, 
  Settings, 
  Bell, 
  Heart,
  LogOut,
  Menu,
  X,
  Plus,
  History,
  Star,
  TrendingUp,
  Tag,
  Stethoscope,
  BarChart3,
  Video
} from 'lucide-react';

// Dashboard Components
import PharmacyOverview from '../components/dashboard/PharmacyOverview';
import EnhancedProductBrowsing from '../components/dashboard/EnhancedProductBrowsing';
import EnhancedPharmacyOrders from '../components/dashboard/EnhancedPharmacyOrders';
import PharmacySettings from '../components/dashboard/PharmacySettings';
import SpecialOffers from '../components/dashboard/SpecialOffers';
import NewFeatures from '../components/dashboard/NewFeatures';
import NotificationCenter from '../components/dashboard/NotificationCenter';
import RealTimeInventory from '../components/dashboard/RealTimeInventory';
import TelehealthPlatform from '../components/dashboard/TelehealthPlatform';

const PharmacyDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { getUnreadCount } = useNotifications();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const unreadNotifications = getUnreadCount('pharmacy');

  const navigation = [
    { name: 'Overview', href: '/dashboard/pharmacy', icon: LayoutDashboard, current: location.pathname === '/dashboard/pharmacy' },
    { name: 'Browse Products', href: '/dashboard/pharmacy/browse', icon: Package, current: location.pathname.includes('/browse') },
    { name: 'Special Offers', href: '/dashboard/pharmacy/offers', icon: Tag, current: location.pathname.includes('/offers') },
    { name: 'My Orders', href: '/dashboard/pharmacy/orders', icon: ShoppingCart, current: location.pathname.includes('/orders') },
    { name: 'Real-Time Inventory', href: '/dashboard/pharmacy/inventory', icon: BarChart3, current: location.pathname.includes('/inventory') },
    { name: 'Telehealth', href: '/dashboard/pharmacy/telehealth', icon: Stethoscope, current: location.pathname.includes('/telehealth') },
    { name: 'Notifications', href: '/dashboard/pharmacy/notifications', icon: Bell, current: location.pathname.includes('/notifications'), badge: unreadNotifications },
    { name: 'New Features', href: '/dashboard/pharmacy/new-features', icon: Star, current: location.pathname.includes('/new-features') },
    { name: 'Favorites', href: '/dashboard/pharmacy/favorites', icon: Heart, current: location.pathname.includes('/favorites') },
    { name: 'Settings', href: '/dashboard/pharmacy/settings', icon: Settings, current: location.pathname.includes('/settings') },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-teal-50 to-emerald-50">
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
            className="px-4 border-r border-gray-200 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-600 lg:hidden"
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
                    placeholder="Search products, wholesalers..."
                    className="block w-full h-full pl-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <Link to="/dashboard/pharmacy/notifications" className="relative">
                <button className="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600 transition-colors">
                  <Bell className="h-6 w-6" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full min-w-[20px] h-5">
                      {unreadNotifications > 99 ? '99+' : unreadNotifications}
                    </span>
                  )}
                </button>
              </Link>
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white">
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
              <FavoritesProvider>
                <Routes>
                  <Route path="/" element={<PharmacyOverview />} />
                  <Route path="/browse/*" element={<EnhancedProductBrowsing />} />
                  <Route path="/offers/*" element={<SpecialOffers />} />
                  <Route path="/orders/*" element={<EnhancedPharmacyOrders />} />
                  <Route path="/inventory/*" element={<RealTimeInventory />} />
                  <Route path="/telehealth/*" element={<TelehealthPlatform />} />
                  <Route path="/notifications/*" element={<NotificationCenter userRole="pharmacy" />} />
                  <Route path="/new-features/*" element={<NewFeatures />} />
                  <Route path="/favorites/*" element={<div>Favorites Coming Soon</div>} />
                  <Route path="/settings/*" element={<PharmacySettings />} />
                </Routes>
              </FavoritesProvider>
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
          <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">GoApace</h1>
            <p className="text-xs text-gray-500">Medical Service Provider Demo</p>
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
                  ? 'bg-gradient-to-r from-teal-50 to-emerald-50 border-r-2 border-teal-600 text-teal-700'
                  : 'text-gray-600 hover:bg-gray-50'
              } group flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200`}
            >
              <div className="flex items-center">
                <item.icon
                  className={`${
                    item.current ? 'text-teal-600' : 'text-gray-400 group-hover:text-gray-500'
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
                <AvatarFallback className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white">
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

export default PharmacyDashboard;
