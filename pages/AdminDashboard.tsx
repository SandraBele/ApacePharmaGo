import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Settings, 
  Database,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Building,
  UserCheck,
  DollarSign,
  Globe,
  Megaphone,
  Award,
  Building2,
  Bell,
  Upload,
  Download,
  Zap,
  Link,
  FileText,
  Server,
  RefreshCw,
  Cloud,
  HardDrive,
  X
} from 'lucide-react';
import PharmacyManagement from '../components/dashboard/PharmacyManagement';
import NotificationCenter from '../components/dashboard/NotificationCenter';
import { OrderManagementSystem } from '../components/dashboard/OrderManagementSystem';
import AnalyticsSystem from '../components/dashboard/AnalyticsSystem';
import AdvancedAdvertisingSystem from '../components/dashboard/AdvancedAdvertisingSystem';
import ProductCatalogManagement from '../components/dashboard/ProductCatalogManagement';
import BusinessManagement from '../components/dashboard/BusinessManagement';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { getUnreadCount } = useNotifications();
  const [activeTab, setActiveTab] = useState('overview');
  
  const unreadNotifications = getUnreadCount('admin');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'business', label: 'Business Management', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
    { id: 'pharmacies', label: 'Pharmacy Management', icon: Building2 },
    { id: 'products', label: 'Product Catalog', icon: Package },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'advertising', label: 'Advertising', icon: Megaphone },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'sales_performance', label: 'Sales Performance', icon: Award },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">GoApace Admin Console</h1>
              <p className="text-sm text-gray-600">System Administration</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-red-600 font-semibold">System Administrator</p>
            </div>
            <button
              onClick={logout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-80px)]">
          <nav className="p-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === item.id
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'overview' && <OverviewContent />}
          {activeTab === 'business' && <BusinessManagement userRole="admin" />}
          {activeTab === 'notifications' && <NotificationCenter userRole="admin" />}
          {activeTab === 'pharmacies' && <PharmacyManagement userRole="admin" currentUserId="admin001" />}
          {activeTab === 'products' && (
            <ProductCatalogManagement userRole="admin" />
          )}
          {activeTab === 'orders' && (
            <OrderManagementSystem userRole="admin" />
          )}
          {activeTab === 'advertising' && <AdvancedAdvertisingSystem userRole="admin" />}
          {activeTab === 'analytics' && <AnalyticsSystem userRole="admin" />}
          {activeTab === 'sales_performance' && <SalesPerformanceContent />}
          {activeTab === 'settings' && <AdminSettingsContent />}
        </div>
      </div>
    </div>
  );
};

// Overview Component
const OverviewContent: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-gray-900">System Overview</h2>
      <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
        <CheckCircle className="w-4 h-4" />
        <span>All Systems Operational</span>
      </div>
    </div>

    {/* Key Metrics */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Users</p>
            <p className="text-3xl font-bold text-gray-900">2,847</p>
            <p className="text-sm text-green-600">+12% from last month</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Active Orders</p>
            <p className="text-3xl font-bold text-gray-900">1,234</p>
            <p className="text-sm text-blue-600">+8% from yesterday</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Revenue (Monthly)</p>
            <p className="text-3xl font-bold text-gray-900">$89,247</p>
            <p className="text-sm text-green-600">+23% from last month</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">System Uptime</p>
            <p className="text-3xl font-bold text-gray-900">99.8%</p>
            <p className="text-sm text-green-600">Last 30 days</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>
    </div>

    {/* Recent Activity */}
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent System Activity</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium text-gray-900">System Backup Completed</p>
              <p className="text-sm text-gray-600">Daily backup completed successfully</p>
            </div>
          </div>
          <span className="text-sm text-gray-500">2 hours ago</span>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <UserCheck className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-gray-900">New Company Registered</p>
              <p className="text-sm text-gray-600">Central Medical Supplies joined the platform</p>
            </div>
          </div>
          <span className="text-sm text-gray-500">4 hours ago</span>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Globe className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-gray-900">API Integration Completed</p>
              <p className="text-sm text-gray-600">Sage Evolution integration successfully configured</p>
            </div>
          </div>
          <span className="text-sm text-gray-500">6 hours ago</span>
        </div>
      </div>
    </div>
  </div>
);

// Enhanced content components







const AdminSettingsContent: React.FC = () => {
  const [notificationTab, setNotificationTab] = React.useState('settings');
  const [showAddAdminModal, setShowAddAdminModal] = React.useState(false);
  const [newAdminData, setNewAdminData] = React.useState({
    name: '',
    email: '',
    role: 'admin'
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
      
      {/* Admin Management */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Current Administrators</p>
              <p className="text-sm text-gray-600">3 active system administrators</p>
            </div>
            <button 
              onClick={() => setShowAddAdminModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Admin
            </button>
          </div>
        </div>
      </div>

      {/* Add Admin Modal */}
      {showAddAdminModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Admin</h3>
              <button
                onClick={() => setShowAddAdminModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission here
                console.log('Adding admin:', newAdminData);
                setShowAddAdminModal(false);
                setNewAdminData({ name: '', email: '', role: 'admin' });
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newAdminData.name}
                  onChange={(e) => setNewAdminData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newAdminData.email}
                  onChange={(e) => setNewAdminData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={newAdminData.role}
                  onChange={(e) => setNewAdminData(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddAdminModal(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* API Integration Settings */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">API Integration Settings</h3>
        <div className="space-y-4">
          {/* Real-time Pharmacy Integration */}
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Real-time Pharmacy Integration</h4>
                  <p className="text-sm text-gray-600">Live data sync with pharmacy management systems</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">Active</span>
                <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  Configure
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium">API Endpoints</span>
                </div>
                <p className="text-xs text-gray-600">12 active endpoints</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <RefreshCw className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium">Sync Status</span>
                </div>
                <p className="text-xs text-gray-600">Last sync: 2 minutes ago</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Link className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium">Connected Systems</span>
                </div>
                <p className="text-xs text-gray-600">24 pharmacy systems</p>
              </div>
            </div>
          </div>

          {/* Manual Document Upload */}
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Upload className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Manual Document Upload</h4>
                  <p className="text-sm text-gray-600">Bulk upload and processing for pharmacy documents</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Upload Center
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium">Product Catalogs</span>
                  </div>
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">CSV, Excel</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium">Inventory Data</span>
                  </div>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">JSON, XML</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">Processing Queue</span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">3 pending</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Export Templates</span>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">5 available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Catalog API Integration */}
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Product Catalog API Integration</h4>
                  <p className="text-sm text-gray-600">Automated product data synchronization</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">Syncing</span>
                <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  Manage
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-4">
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <div className="text-lg font-bold text-gray-900">1,247</div>
                <div className="text-xs text-gray-600">Total Products</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <div className="text-lg font-bold text-green-600">98.5%</div>
                <div className="text-xs text-gray-600">Sync Success Rate</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <div className="text-lg font-bold text-blue-600">15</div>
                <div className="text-xs text-gray-600">API Sources</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <div className="text-lg font-bold text-purple-600">2m 34s</div>
                <div className="text-xs text-gray-600">Last Update</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    {/* Auto Payments */}
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Auto Payment Settings</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-gray-900">Monthly Service Payment</p>
            <p className="text-sm text-gray-600">Automatically charge service fees every 30 days</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">Active</span>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Configure
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-gray-900">Payment Method</p>
            <p className="text-sm text-gray-600">Default payment method for auto charges</p>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Update Method
          </button>
        </div>
      </div>
    </div>

    {/* Enhanced Notification Settings */}
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Notification Management</h3>
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setNotificationTab('settings')}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              notificationTab === 'settings' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setNotificationTab('history')}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              notificationTab === 'history' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            History
          </button>
        </div>
      </div>

      {notificationTab === 'settings' && (
        <div className="space-y-4">
          {/* Internal Team Approval Request */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-blue-600" />
                <p className="font-medium text-gray-900">Internal Team Approval Request</p>
              </div>
              <p className="text-sm text-gray-600">Notifications for internal team approvals and reviews</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Client Request */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="w-4 h-4 text-green-600" />
                <p className="font-medium text-gray-900">Client Request</p>
              </div>
              <p className="text-sm text-gray-600">Notifications for client registrations and service requests</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Urgent Request */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <p className="font-medium text-gray-900">Urgent Request</p>
              </div>
              <p className="text-sm text-gray-600">High-priority notifications requiring immediate attention</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* System Alert Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-orange-600" />
                <p className="font-medium text-gray-900">System Alert Notifications</p>
              </div>
              <p className="text-sm text-gray-600">Critical system alerts and maintenance notifications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* User Inquiries */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Bell className="w-4 h-4 text-purple-600" />
                <p className="font-medium text-gray-900">User Inquiries</p>
              </div>
              <p className="text-sm text-gray-600">Notifications for user questions and support requests</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      )}

      {notificationTab === 'history' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Recent notification activity and management</p>
            <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              Clear History
            </button>
          </div>
          
          <div className="space-y-3">
            {[
              {
                type: 'Urgent Request',
                message: 'Emergency medication request from Central Pharmacy',
                time: '2 minutes ago',
                status: 'active',
                icon: AlertTriangle,
                color: 'red'
              },
              {
                type: 'Client Request',
                message: 'New pharmacy registration - MedCore Pharmacy',
                time: '15 minutes ago',
                status: 'completed',
                icon: Building2,
                color: 'green'
              },
              {
                type: 'Internal Team Approval',
                message: 'Product catalog update approval required',
                time: '1 hour ago',
                status: 'pending',
                icon: Users,
                color: 'blue'
              },
              {
                type: 'System Alert',
                message: 'Scheduled maintenance completed successfully',
                time: '2 hours ago',
                status: 'completed',
                icon: Activity,
                color: 'orange'
              },
              {
                type: 'User Inquiry',
                message: 'Support ticket #1247 - Order tracking issue',
                time: '3 hours ago',
                status: 'completed',
                icon: Bell,
                color: 'purple'
              }
            ].map((notification, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 bg-${notification.color}-100 rounded-full flex items-center justify-center`}>
                    <notification.icon className={`w-4 h-4 text-${notification.color}-600`} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{notification.type}</p>
                    <p className="text-sm text-gray-600">{notification.message}</p>
                    <p className="text-xs text-gray-500">{notification.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    notification.status === 'active' ? 'bg-red-100 text-red-800' :
                    notification.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {notification.status}
                  </span>
                  <button className="px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                    Edit
                  </button>
                  <button className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 border border-red-200 rounded transition-colors">
                    Reverse
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
  );
};

const SalesPerformanceContent: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Sales Team Performance</h2>
    
    {/* Performance Overview */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Sales Reps</p>
            <p className="text-3xl font-bold text-gray-900">86</p>
            <p className="text-sm text-green-600">+3 this month</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Monthly Target Achievement</p>
            <p className="text-3xl font-bold text-gray-900">87%</p>
            <p className="text-sm text-green-600">Above target</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">New Pharmacies Added</p>
            <p className="text-3xl font-bold text-gray-900">24</p>
            <p className="text-sm text-blue-600">This month</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Building className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>
    </div>

    {/* Top Performers */}
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Sales Reps</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">1</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">John Mukamuri</p>
              <p className="text-sm text-gray-600">Zimbabwe Territory</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-900">$45,230</p>
            <p className="text-sm text-gray-600">15 pharmacies added</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">2</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Sarah Mwanza</p>
              <p className="text-sm text-gray-600">Zambia Territory</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-900">$38,950</p>
            <p className="text-sm text-gray-600">12 pharmacies added</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">3</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Michael Shaanika</p>
              <p className="text-sm text-gray-600">Namibia Territory</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-900">$34,680</p>
            <p className="text-sm text-gray-600">9 pharmacies added</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
