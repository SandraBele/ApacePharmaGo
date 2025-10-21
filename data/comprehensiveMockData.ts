// Comprehensive mock data for GoApace Medical Portal System

export interface Pharmacy {
  id: string;
  name: string;
  registrationNumber: string;
  country: string;
  city: string;
  address: string;
  coordinates: { lat: number; lng: number };
  contactPersons: ContactPerson[];
  phone: string;
  email: string;
  status: 'active' | 'pending' | 'suspended';
  stockOrderingFrequency: 'weekly' | 'monthly' | 'quarterly';
  creditLimit: number;
  totalOrders: number;
  lastOrderDate: string;
  createdBy: string;
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
  stockLevels: Record<string, number>;
  reorderThresholds: Record<string, number>;
  averageOrderValue: number;
  orderingTrends: {
    month: string;
    orders: number;
    value: number;
  }[];
}

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  name: string;
  genericName: string;
  manufacturer: string;
  category: string;
  dosageForm: string;
  strength: string;
  packSize: number;
  batchNumber: string;
  expiryDate: string;
  stockQuantity: number;
  reorderLevel: number;
  unitPrice: number;
  wholesalePrice: number;
  location: string;
  imageUrl: string;
  barcode: string;
  isControlled: boolean;
  requiresPrescription: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  pharmacyId: string;
  pharmacyName: string;
  wholesalerId: string;
  salesRepId: string;
  items: OrderItem[];
  subtotal: number;
  taxAmount: number;
  shippingCost: number;
  totalAmount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  expectedDelivery: string;
  actualDelivery?: string;
  shippingAddress: string;
  billingAddress: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'approved' | 'paid' | 'failed' | 'refunded';
  notes: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isTenderOrder: boolean;
  tenderReference?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  discount: number;
  batchNumber: string;
  expiryDate: string;
}

export interface PendingApproval {
  id: string;
  type: 'pharmacy_registration' | 'pharmacy_update' | 'product_addition';
  requestedBy: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  data: any;
  reviewedBy?: string;
  reviewDate?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  type: 'internal_team_approval_request' | 'client_request' | 'urgent_request' | 'system_alert' | 'user_inquiry' | 'order_issue' | 'stock_alert';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  message: string;
  fromUser: string;
  fromUserRole: 'pharmacy' | 'sales_rep' | 'wholesaler' | 'warehouse' | 'system';
  timestamp: string;
  isRead: boolean;
  requiresAction: boolean;
  actionType?: 'approve' | 'review' | 'respond';
  relatedId?: string;
  metadata?: Record<string, any>;
}

// 50 comprehensive pharmacy data across Zimbabwe, Zambia, and Namibia
export const mockPharmacies: Pharmacy[] = [
  // Zimbabwe Pharmacies (20)
  {
    id: 'ZW001',
    name: 'Harare Central Pharmacy',
    registrationNumber: 'ZW-PHM-001',
    country: 'Zimbabwe',
    city: 'Harare',
    address: '123 Samora Machel Avenue, Harare CBD',
    coordinates: { lat: -17.8252, lng: 31.0335 },
    contactPersons: [
      { id: 'cp001', name: 'Dr. Sarah Mukamuri', role: 'Chief Pharmacist', phone: '+263712345001', email: 'sarah@hararecentral.co.zw', isPrimary: true },
      { id: 'cp002', name: 'Mr. John Chigamba', role: 'Assistant Manager', phone: '+263712345002', email: 'john@hararecentral.co.zw', isPrimary: false }
    ],
    phone: '+263712345001',
    email: 'info@hararecentral.co.zw',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 50000,
    totalOrders: 342,
    lastOrderDate: '2025-06-26',
    averageOrderValue: 1250.50,
    orderingTrends: [
      { month: '2025-03', orders: 28, value: 35000 },
      { month: '2025-04', orders: 32, value: 40000 },
      { month: '2025-05', orders: 29, value: 36250 },
      { month: '2025-06', orders: 35, value: 43750 }
    ],
    createdBy: 'admin001',
    createdAt: '2024-01-15',
    approvedBy: 'admin001',
    approvedAt: '2024-01-15',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'ZW002',
    name: 'Bulawayo Medical Supplies',
    registrationNumber: 'ZW-PHM-002',
    country: 'Zimbabwe',
    city: 'Bulawayo',
    address: '456 Fife Street, Bulawayo',
    coordinates: { lat: -20.1619, lng: 28.5906 },
    contactPersons: [
      { id: 'cp003', name: 'Dr. Michael Ndebele', role: 'Owner Pharmacist', phone: '+263912345003', email: 'michael@bulawayomed.co.zw', isPrimary: true }
    ],
    phone: '+263912345003',
    email: 'orders@bulawayomed.co.zw',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 35000,
    totalOrders: 198,
    lastOrderDate: '2025-06-24',
    averageOrderValue: 1850.75,
    orderingTrends: [
      { month: '2025-03', orders: 15, value: 27750 },
      { month: '2025-04', orders: 18, value: 33300 },
      { month: '2025-05', orders: 16, value: 29600 },
      { month: '2025-06', orders: 17, value: 31450 }
    ],
    createdBy: 'sales001',
    createdAt: '2024-02-20',
    approvedBy: 'admin001',
    approvedAt: '2024-02-21',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'ZW003',
    name: 'Chitungwiza Community Pharmacy',
    registrationNumber: 'ZW-PHM-003',
    country: 'Zimbabwe',
    city: 'Chitungwiza',
    address: '789 Seke Road, Chitungwiza',
    coordinates: { lat: -18.0145, lng: 31.0789 },
    contactPersons: [
      { id: 'cp004', name: 'Mrs. Grace Marondera', role: 'Pharmacist in Charge', phone: '+263775645004', email: 'grace@chitungwizapharm.co.zw', isPrimary: true }
    ],
    phone: '+263775645004',
    email: 'info@chitungwizapharm.co.zw',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 25000,
    totalOrders: 156,
    lastOrderDate: '2025-06-25',
    averageOrderValue: 945.30,
    orderingTrends: [
      { month: '2025-03', orders: 12, value: 11340 },
      { month: '2025-04', orders: 14, value: 13230 },
      { month: '2025-05', orders: 13, value: 12290 },
      { month: '2025-06', orders: 15, value: 14180 }
    ],
    createdBy: 'sales002',
    createdAt: '2024-03-10',
    approvedBy: 'admin001',
    approvedAt: '2024-03-11',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'ZW004',
    name: 'Gweru Provincial Pharmacy',
    registrationNumber: 'ZW-PHM-004',
    country: 'Zimbabwe',
    city: 'Gweru',
    address: '321 Main Street, Gweru',
    coordinates: { lat: -19.4500, lng: 29.8167 },
    contactPersons: [
      { id: 'cp005', name: 'Dr. Peter Shonhiwa', role: 'Chief Pharmacist', phone: '+263785945005', email: 'peter@gwerupharm.co.zw', isPrimary: true }
    ],
    phone: '+263785945005',
    email: 'provincial@gwerupharm.co.zw',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 40000,
    totalOrders: 89,
    lastOrderDate: '2025-06-20',
    averageOrderValue: 2150.80,
    orderingTrends: [
      { month: '2025-03', orders: 7, value: 15055 },
      { month: '2025-04', orders: 9, value: 19360 },
      { month: '2025-05', orders: 8, value: 17200 },
      { month: '2025-06', orders: 6, value: 12905 }
    ],
    createdBy: 'admin001',
    createdAt: '2024-04-15',
    approvedBy: 'admin001',
    approvedAt: '2024-04-15',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'ZW005',
    name: 'Mutare Border Pharmacy',
    registrationNumber: 'ZW-PHM-005',
    country: 'Zimbabwe',
    city: 'Mutare',
    address: '654 Herbert Chitepo Street, Mutare',
    coordinates: { lat: -18.9707, lng: 32.6473 },
    contactPersons: [
      { id: 'cp006', name: 'Ms. Tendai Makoni', role: 'Manager', phone: '+263772345006', email: 'tendai@mutarepharm.co.zw', isPrimary: true }
    ],
    phone: '+263772345006',
    email: 'border@mutarepharm.co.zw',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 30000,
    totalOrders: 267,
    lastOrderDate: '2025-06-27',
    averageOrderValue: 1125.45,
    orderingTrends: [
      { month: '2025-03', orders: 22, value: 24760 },
      { month: '2025-04', orders: 25, value: 28125 },
      { month: '2025-05', orders: 23, value: 25885 },
      { month: '2025-06', orders: 26, value: 29260 }
    ],
    createdBy: 'sales001',
    createdAt: '2024-05-01',
    approvedBy: 'admin001',
    approvedAt: '2024-05-02',
    stockLevels: {},
    reorderThresholds: {}
  },

  // Zambia Pharmacies (15)
  {
    id: 'ZM001',
    name: 'Lusaka Medical Centre Pharmacy',
    registrationNumber: 'ZM-PHM-001',
    country: 'Zambia',
    city: 'Lusaka',
    address: '123 Cairo Road, Lusaka',
    coordinates: { lat: -15.3875, lng: 28.3228 },
    contactPersons: [
      { id: 'cp020', name: 'Dr. Chipo Mwansa', role: 'Chief Pharmacist', phone: '+260977123020', email: 'chipo@lusakamed.zm', isPrimary: true },
      { id: 'cp021', name: 'Mr. Brian Mulenga', role: 'Operations Manager', phone: '+260977123021', email: 'brian@lusakamed.zm', isPrimary: false }
    ],
    phone: '+260977123020',
    email: 'info@lusakamed.zm',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 45000,
    totalOrders: 278,
    lastOrderDate: '2025-06-26',
    averageOrderValue: 1675.25,
    orderingTrends: [
      { month: '2025-03', orders: 24, value: 40200 },
      { month: '2025-04', orders: 27, value: 45225 },
      { month: '2025-05', orders: 25, value: 41875 },
      { month: '2025-06', orders: 28, value: 46900 }
    ],
    createdBy: 'admin001',
    createdAt: '2024-01-20',
    approvedBy: 'admin001',
    approvedAt: '2024-01-20',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'ZM002',
    name: 'Ndola Copper Belt Pharmacy',
    registrationNumber: 'ZM-PHM-002',
    country: 'Zambia',
    city: 'Ndola',
    address: '456 Independence Avenue, Ndola',
    coordinates: { lat: -12.9685, lng: 28.6367 },
    contactPersons: [
      { id: 'cp022', name: 'Dr. Joseph Tembo', role: 'Owner Pharmacist', phone: '+260966234022', email: 'joseph@ndolapharm.zm', isPrimary: true }
    ],
    phone: '+260966234022',
    email: 'copper@ndolapharm.zm',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 38000,
    totalOrders: 145,
    lastOrderDate: '2025-06-23',
    averageOrderValue: 2240.60,
    orderingTrends: [
      { month: '2025-03', orders: 11, value: 24647 },
      { month: '2025-04', orders: 13, value: 29128 },
      { month: '2025-05', orders: 12, value: 26888 },
      { month: '2025-06', orders: 14, value: 31368 }
    ],
    createdBy: 'sales003',
    createdAt: '2024-02-15',
    approvedBy: 'admin001',
    approvedAt: '2024-02-16',
    stockLevels: {},
    reorderThresholds: {}
  },

  // Namibia Pharmacies (15)
  {
    id: 'NA001',
    name: 'Windhoek Central Pharmacy',
    registrationNumber: 'NA-PHM-001',
    country: 'Namibia',
    city: 'Windhoek',
    address: '123 Independence Avenue, Windhoek',
    coordinates: { lat: -22.5609, lng: 17.0658 },
    contactPersons: [
      { id: 'cp035', name: 'Dr. Helena Namses', role: 'Chief Pharmacist', phone: '+264811234035', email: 'helena@windhoekcentral.na', isPrimary: true },
      { id: 'cp036', name: 'Mr. Andreas Shilongo', role: 'Assistant Manager', phone: '+264811234036', email: 'andreas@windhoekcentral.na', isPrimary: false }
    ],
    phone: '+264811234035',
    email: 'central@windhoekcentral.na',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 42000,
    totalOrders: 234,
    lastOrderDate: '2025-06-27',
    averageOrderValue: 1890.75,
    orderingTrends: [
      { month: '2025-03', orders: 20, value: 37815 },
      { month: '2025-04', orders: 23, value: 43488 },
      { month: '2025-05', orders: 21, value: 39705 },
      { month: '2025-06', orders: 24, value: 45378 }
    ],
    createdBy: 'admin001',
    createdAt: '2024-01-10',
    approvedBy: 'admin001',
    approvedAt: '2024-01-10',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'NA002',
    name: 'Swakopmund Coastal Pharmacy',
    registrationNumber: 'NA-PHM-002',
    country: 'Namibia',
    city: 'Swakopmund',
    address: '456 Strand Street, Swakopmund',
    coordinates: { lat: -22.6792, lng: 14.5272 },
    contactPersons: [
      { id: 'cp037', name: 'Dr. Klaus Mueller', role: 'Owner Pharmacist', phone: '+264815567037', email: 'klaus@swakopmundcoastal.na', isPrimary: true }
    ],
    phone: '+264815567037',
    email: 'coastal@swakopmundcoastal.na',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 28000,
    totalOrders: 98,
    lastOrderDate: '2025-06-22',
    averageOrderValue: 2650.90,
    orderingTrends: [
      { month: '2025-03', orders: 8, value: 21207 },
      { month: '2025-04', orders: 9, value: 23858 },
      { month: '2025-05', orders: 7, value: 18556 },
      { month: '2025-06', orders: 10, value: 26509 }
    ],
    createdBy: 'sales004',
    createdAt: '2024-03-05',
    approvedBy: 'admin001',
    approvedAt: '2024-03-06',
    stockLevels: {},
    reorderThresholds: {}
  },
  {
    id: 'GOV001',
    name: 'Ministry of Health - Central Medical Stores',
    registrationNumber: 'ZW-GOV-001',
    country: 'Zimbabwe',
    city: 'Harare',
    address: 'Ministry of Health Complex, Causeway, Harare',
    coordinates: { lat: -17.8145, lng: 31.0487 },
    contactPersons: [
      { id: 'cp051', name: 'Dr. Michael Chigwedere', role: 'Director of Procurement', phone: '+263-4-567-890', email: 'michael.chigwedere@mohcc.gov.zw', isPrimary: true }
    ],
    phone: '+263-4-567-890',
    email: 'procurement@mohcc.gov.zw',
    status: 'active',
    stockOrderingFrequency: 'quarterly',
    creditLimit: 500000,
    totalOrders: 24,
    lastOrderDate: '2025-06-15',
    averageOrderValue: 125000.00,
    orderingTrends: [
      { month: '2025-01', orders: 2, value: 250000 },
      { month: '2025-02', orders: 1, value: 125000 },
      { month: '2025-03', orders: 3, value: 375000 },
      { month: '2025-04', orders: 2, value: 250000 },
      { month: '2025-05', orders: 1, value: 125000 },
      { month: '2025-06', orders: 2, value: 230000 }
    ],
    createdBy: 'admin',
    createdAt: '2022-08-01',
    approvedBy: 'Ministry Authorization',
    approvedAt: '2022-08-01',
    stockLevels: {
      'PROD001': 15000,
      'PROD002': 8500,
      'PROD003': 12000
    },
    reorderThresholds: {
      'PROD001': 5000,
      'PROD002': 3000,
      'PROD003': 4000
    }
  },
  {
    id: 'GOV002',
    name: 'Provincial Hospital - Bulawayo Medical Stores',
    registrationNumber: 'ZW-GOV-002',
    country: 'Zimbabwe',
    city: 'Bulawayo',
    address: 'Provincial Hospital Complex, Bulawayo',
    coordinates: { lat: -20.1664, lng: 28.5828 },
    contactPersons: [
      { id: 'cp052', name: 'Dr. Patience Makoni', role: 'Chief Medical Officer', phone: '+263-9-234-567', email: 'patience.makoni@bulawayohospital.gov.zw', isPrimary: true }
    ],
    phone: '+263-9-234-567',
    email: 'medical@bulawayohospital.gov.zw',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 200000,
    totalOrders: 36,
    lastOrderDate: '2025-06-20',
    averageOrderValue: 35000.00,
    orderingTrends: [
      { month: '2025-01', orders: 3, value: 105000 },
      { month: '2025-02', orders: 2, value: 70000 },
      { month: '2025-03', orders: 4, value: 140000 },
      { month: '2025-04', orders: 3, value: 105000 },
      { month: '2025-05', orders: 2, value: 70000 },
      { month: '2025-06', orders: 3, value: 95000 }
    ],
    createdBy: 'admin',
    createdAt: '2023-02-15',
    approvedBy: 'Provincial Health Authority',
    approvedAt: '2023-02-16',
    stockLevels: {
      'PROD001': 3500,
      'PROD002': 2800,
      'PROD003': 4200
    },
    reorderThresholds: {
      'PROD001': 1000,
      'PROD002': 800,
      'PROD003': 1200
    }
  },
  {
    id: 'KE001',
    name: 'Nairobi Central Pharmacy',
    registrationNumber: 'KE-PH-001-2025',
    country: 'Kenya',
    city: 'Nairobi',
    address: '456 Kenyatta Avenue, Nairobi CBD, Kenya',
    coordinates: { lat: -1.2864, lng: 36.8172 },
    contactPersons: [
      {
        id: 'CP-KE001-01',
        name: 'Dr. Sarah Wanjiku',
        role: 'Head Pharmacist',
        phone: '+254-20-123456',
        email: 'sarah.wanjiku@nairobicentralpharmacy.co.ke',
        isPrimary: true
      }
    ],
    phone: '+254-20-123456',
    email: 'orders@nairobicentralpharmacy.co.ke',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 45000,
    totalOrders: 89,
    lastOrderDate: '2025-06-23',
    createdBy: 'SR004',
    createdAt: '2023-08-15T10:00:00Z',
    approvedBy: 'ADMIN001',
    approvedAt: '2023-08-16T14:30:00Z',
    stockLevels: {
      'PROD001': 800,
      'PROD002': 600,
      'PROD009': 400
    },
    reorderThresholds: {
      'PROD001': 100,
      'PROD002': 150,
      'PROD009': 80
    },
    averageOrderValue: 2450.00,
    orderingTrends: [
      { month: '2025-03', orders: 12, value: 29400 },
      { month: '2025-04', orders: 15, value: 36750 },
      { month: '2025-05', orders: 18, value: 44100 },
      { month: '2025-06', orders: 21, value: 51450 }
    ]
  },
  {
    id: 'UG001',
    name: 'Kampala Medical Supplies',
    registrationNumber: 'UG-PH-002-2025',
    country: 'Uganda',
    city: 'Kampala',
    address: '123 Bombo Road, Kampala, Uganda',
    coordinates: { lat: 0.3476, lng: 32.5825 },
    contactPersons: [
      {
        id: 'CP-UG001-01',
        name: 'Dr. Moses Mukasa',
        role: 'Supply Manager',
        phone: '+256-41-789012',
        email: 'moses.mukasa@kampalamed.co.ug',
        isPrimary: true
      }
    ],
    phone: '+256-41-789012',
    email: 'supply@kampalamed.co.ug',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 65000,
    totalOrders: 156,
    lastOrderDate: '2025-06-22',
    createdBy: 'SR002',
    createdAt: '2023-11-20T09:15:00Z',
    approvedBy: 'ADMIN001',
    approvedAt: '2023-11-21T11:45:00Z',
    stockLevels: {
      'PROD002': 1200,
      'PROD011': 800,
      'PROD013': 600
    },
    reorderThresholds: {
      'PROD002': 200,
      'PROD011': 120,
      'PROD013': 150
    },
    averageOrderValue: 3200.00,
    orderingTrends: [
      { month: '2025-03', orders: 20, value: 64000 },
      { month: '2025-04', orders: 25, value: 80000 },
      { month: '2025-05', orders: 28, value: 89600 },
      { month: '2025-06', orders: 32, value: 102400 }
    ]
  },
  {
    id: 'GH001',
    name: 'Accra Health Solutions',
    registrationNumber: 'GH-PH-001-2025',
    country: 'Ghana',
    city: 'Accra',
    address: '789 Independence Avenue, Accra, Ghana',
    coordinates: { lat: 5.6037, lng: -0.1870 },
    contactPersons: [
      {
        id: 'CP-GH001-01',
        name: 'Dr. Kwame Asante',
        role: 'Chief Pharmacist',
        phone: '+233-30-234567',
        email: 'kwame.asante@accrahealth.com.gh',
        isPrimary: true
      }
    ],
    phone: '+233-30-234567',
    email: 'orders@accrahealth.com.gh',
    status: 'active',
    stockOrderingFrequency: 'monthly',
    creditLimit: 35000,
    totalOrders: 67,
    lastOrderDate: '2025-06-24',
    createdBy: 'SR001',
    createdAt: '2024-01-10T08:30:00Z',
    approvedBy: 'ADMIN002',
    approvedAt: '2024-01-11T16:20:00Z',
    stockLevels: {
      'PROD001': 600,
      'PROD015': 400,
      'PROD009': 300
    },
    reorderThresholds: {
      'PROD001': 100,
      'PROD015': 80,
      'PROD009': 60
    },
    averageOrderValue: 1850.00,
    orderingTrends: [
      { month: '2025-03', orders: 8, value: 14800 },
      { month: '2025-04', orders: 12, value: 22200 },
      { month: '2025-05', orders: 16, value: 29600 },
      { month: '2025-06', orders: 19, value: 35150 }
    ]
  },
  {
    id: 'NG001',
    name: 'Lagos Premier Pharmacy',
    registrationNumber: 'NG-PH-003-2025',
    country: 'Nigeria',
    city: 'Lagos',
    address: '321 Victoria Island, Lagos, Nigeria',
    coordinates: { lat: 6.4281, lng: 3.4219 },
    contactPersons: [
      {
        id: 'CP-NG001-01',
        name: 'Dr. Adaora Okafor',
        role: 'Managing Director',
        phone: '+234-1-345678',
        email: 'adaora.okafor@lagospremier.com.ng',
        isPrimary: true
      }
    ],
    phone: '+234-1-345678',
    email: 'supply@lagospremier.com.ng',
    status: 'active',
    stockOrderingFrequency: 'weekly',
    creditLimit: 55000,
    totalOrders: 134,
    lastOrderDate: '2025-06-23',
    createdBy: 'SR003',
    createdAt: '2023-12-05T12:45:00Z',
    approvedBy: 'ADMIN001',
    approvedAt: '2023-12-06T09:15:00Z',
    stockLevels: {
      'PROD002': 1000,
      'PROD013': 700,
      'PROD016': 500
    },
    reorderThresholds: {
      'PROD002': 180,
      'PROD013': 120,
      'PROD016': 100
    },
    averageOrderValue: 2780.00,
    orderingTrends: [
      { month: '2025-03', orders: 18, value: 50040 },
      { month: '2025-04', orders: 22, value: 61160 },
      { month: '2025-05', orders: 28, value: 77840 },
      { month: '2025-06', orders: 35, value: 97300 }
    ]
  }
];

// Simplified API functions
export const pharmacyAPI = {
  getAll: () => Promise.resolve(mockPharmacies),
  getById: (id: string) => Promise.resolve(mockPharmacies.find(p => p.id === id) || null),
  create: (pharmacy: Partial<Pharmacy>) => Promise.resolve({ 
    id: `NEW${Date.now()}`, 
    ...pharmacy,
    contactPersons: [],
    stockLevels: {},
    reorderThresholds: {},
    orderingTrends: [],
    totalOrders: 0,
    averageOrderValue: 0
  } as Pharmacy),
  update: (id: string, pharmacy: Partial<Pharmacy>) => {
    const index = mockPharmacies.findIndex(p => p.id === id);
    if (index !== -1) {
      mockPharmacies[index] = { ...mockPharmacies[index], ...pharmacy };
      return Promise.resolve(mockPharmacies[index]);
    }
    return Promise.resolve(null);
  },
  delete: (id: string) => {
    const index = mockPharmacies.findIndex(p => p.id === id);
    if (index !== -1) {
      mockPharmacies.splice(index, 1);
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }
};

export const productAPI = {
  getAll: () => Promise.resolve([]),
  getById: (id: string) => Promise.resolve(null),
  create: (product: Partial<Product>) => Promise.resolve({ id: 'new', ...product }),
  update: (id: string, product: Partial<Product>) => Promise.resolve({ id, ...product }),
  delete: (id: string) => Promise.resolve(true)
};

export const orderAPI = {
  getAll: () => Promise.resolve([]),
  getById: (id: string) => Promise.resolve(null),
  create: (order: Partial<Order>) => Promise.resolve({ id: 'new', ...order }),
  update: (id: string, order: Partial<Order>) => Promise.resolve({ id, ...order }),
  delete: (id: string) => Promise.resolve(true)
};

// Sample notifications for super admin
export const mockNotifications: Notification[] = [
  {
    id: 'NOT001',
    type: 'internal_team_approval_request',
    priority: 'high',
    title: 'Warehouse Stock Transfer Authorization',
    message: 'Warehouse team requests approval for inter-facility stock transfer between Harare and Lusaka warehouses.',
    fromUser: 'warehouse001',
    fromUserRole: 'warehouse',
    timestamp: '2025-06-27T09:30:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'TRANSFER-2025-001',
    metadata: {
      transferType: 'Inter-facility',
      fromWarehouse: 'Harare Central',
      toWarehouse: 'Lusaka Main',
      requestedBy: 'James Moyo'
    }
  },
  {
    id: 'NOT002',
    type: 'client_request',
    priority: 'medium',
    title: 'Credit Limit Increase Request',
    message: 'Harare Central Pharmacy is requesting an increase in their credit limit from $50,000 to $75,000.',
    fromUser: 'ZW001',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T08:15:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'review',
    relatedId: 'ZW001',
    metadata: {
      currentLimit: 50000,
      requestedLimit: 75000,
      pharmacyName: 'Harare Central Pharmacy'
    }
  },
  {
    id: 'NOT003',
    type: 'stock_alert',
    priority: 'urgent',
    title: 'Critical Stock Shortage Alert',
    message: 'Multiple pharmacies reporting stock shortages for Paracetamol 500mg tablets.',
    fromUser: 'system',
    fromUserRole: 'system',
    timestamp: '2025-06-27T07:45:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'review',
    metadata: {
      affectedPharmacies: 5,
      productName: 'Paracetamol 500mg',
      stockLevel: 'Critical'
    }
  },
  {
    id: 'NOT004',
    type: 'order_issue',
    priority: 'high',
    title: 'Order Delivery Delay Complaint',
    message: 'Windhoek Central Pharmacy reports delayed delivery for Order #GO-2025-156.',
    fromUser: 'NA001',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T06:20:00Z',
    isRead: true,
    requiresAction: true,
    actionType: 'respond',
    relatedId: 'GO-2025-156',
    metadata: {
      orderNumber: 'GO-2025-156',
      expectedDelivery: '2025-06-25',
      pharmacyName: 'Windhoek Central Pharmacy'
    }
  },
  {
    id: 'NOT005',
    type: 'urgent_request',
    priority: 'urgent',
    title: 'Emergency Medicine Authorization Required',
    message: 'URGENT: Emergency authorization needed for controlled substance delivery to hospital. Patient critical condition.',
    fromUser: 'ZW005',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T12:30:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'EMERGENCY-2025-003',
    metadata: {
      medicationType: 'Controlled Substance',
      hospitalName: 'Harare General Hospital',
      patientCriticality: 'Critical',
      requestedBy: 'Dr. Sarah Mukamuri'
    }
  },
  {
    id: 'NOT006',
    type: 'system_alert',
    priority: 'low',
    title: 'System Maintenance Scheduled',
    message: 'Planned system maintenance scheduled for this weekend. All users have been notified.',
    fromUser: 'system',
    fromUserRole: 'system',
    timestamp: '2025-06-26T10:00:00Z',
    isRead: true,
    requiresAction: false,
    metadata: {
      maintenanceDate: '2025-06-29',
      duration: '4 hours',
      affectedServices: 'All'
    }
  },
  {
    id: 'NOT007',
    type: 'internal_team_approval_request',
    priority: 'urgent',
    title: 'Emergency Stock Transfer Authorization',
    message: 'Warehouse Manager James Moyo requests immediate authorization for emergency stock transfer from Harare to Lusaka warehouse.',
    fromUser: 'warehouse001',
    fromUserRole: 'warehouse',
    timestamp: '2025-06-27T11:45:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'TRANSFER001',
    metadata: {
      fromWarehouse: 'Harare Central Warehouse',
      toWarehouse: 'Lusaka Distribution Center',
      transferValue: 15000,
      reason: 'Critical shortage for emergency orders',
      warehouseManager: 'James Moyo'
    }
  },
  {
    id: 'NOT008',
    type: 'user_inquiry',
    priority: 'high',
    title: 'Warehouse Temperature Control Alert',
    message: 'Warehouse in Windhoek reports temperature control malfunction affecting cold chain products.',
    fromUser: 'warehouse002',
    fromUserRole: 'warehouse',
    timestamp: '2025-06-27T11:30:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'respond',
    relatedId: 'TEMP_ALERT002',
    metadata: {
      warehouseLocation: 'Windhoek, Namibia',
      affectedProducts: ['Insulin', 'Vaccines', 'Biologics'],
      currentTemperature: 15.2,
      targetTemperature: '2-8°C',
      estimatedLoss: 8500
    }
  },
  {
    id: 'NOT009',
    type: 'internal_team_approval_request',
    priority: 'high',
    title: 'Special Pricing Authorization Request',
    message: 'Sales Rep Maria Santos requests special pricing authorization for bulk order from Red Cross Namibia.',
    fromUser: 'sales002',
    fromUserRole: 'sales_rep',
    timestamp: '2025-06-27T10:15:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'PRICE_REQ001',
    metadata: {
      customer: 'Red Cross Namibia',
      orderValue: 25000,
      requestedDiscount: 25,
      reason: 'Humanitarian aid for flood victims',
      salesRep: 'Maria Santos'
    }
  },
  {
    id: 'NOT010',
    type: 'user_inquiry',
    title: 'Delivery Schedule Change Request',
    message: 'Lusaka Central Pharmacy requests permanent change to their delivery schedule due to operational changes.',
    priority: 'medium',
    fromUser: 'ZM001',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T09:00:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'review',
    relatedId: 'SCHEDULE_001',
    metadata: {
      pharmacyName: 'Lusaka Central Pharmacy',
      currentSchedule: 'Tuesdays and Fridays',
      requestedSchedule: 'Mondays and Thursdays',
      reason: 'Better alignment with patient visit patterns'
    }
  },
  {
    id: 'NOT011',
    type: 'internal_team_approval_request',
    priority: 'high',
    title: 'Inventory Write-off Authorization',
    message: 'Warehouse requests authorization to write off expired medications worth $5,200.',
    fromUser: 'warehouse003',
    fromUserRole: 'warehouse',
    timestamp: '2025-06-27T08:30:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'WRITEOFF001',
    metadata: {
      warehouseLocation: 'Bulawayo Storage Facility',
      writeoffValue: 5200,
      expiredProducts: 12,
      reason: 'Products expired beyond safety margin',
      warehouseManager: 'Tendai Mukamuri'
    }
  },
  {
    id: 'NOT012',
    type: 'user_inquiry',
    priority: 'medium',
    title: 'Payment Terms Modification Request',
    message: 'Chitungwiza Community Pharmacy requests modification of payment terms from 30 days to 45 days.',
    fromUser: 'ZW003',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T07:15:00Z',
    isRead: true,
    requiresAction: true,
    actionType: 'review',
    relatedId: 'PAYMENT_TERMS001',
    metadata: {
      pharmacyName: 'Chitungwiza Community Pharmacy',
      currentTerms: '30 days',
      requestedTerms: '45 days',
      justification: 'Improved cash flow management',
      averageMonthlyOrders: 12000
    }
  },
  {
    id: 'NOT013',
    type: 'internal_team_approval_request',
    priority: 'medium',
    title: 'New Sales Territory Assignment',
    message: 'Sales Rep Peter Kalenga requests reassignment to cover additional territories in Northern Namibia.',
    fromUser: 'sales004',
    fromUserRole: 'sales_rep',
    timestamp: '2025-06-26T16:45:00Z',
    isRead: true,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'TERRITORY001',
    metadata: {
      salesRep: 'Peter Kalenga',
      currentTerritory: 'Windhoek and surrounding areas',
      requestedTerritory: 'Northern Namibia regions',
      businessJustification: 'Untapped market potential',
      travelRequirements: 'Increased'
    }
  },
  {
    id: 'NOT014',
    type: 'client_request',
    priority: 'high',
    title: 'Bulk Order Discount Request',
    message: 'Windhoek Central Pharmacy requests special pricing for bulk order of 10,000+ units of essential medicines.',
    fromUser: 'NA001',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T13:20:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'review',
    relatedId: 'BULK-2025-005',
    metadata: {
      pharmacyName: 'Windhoek Central Pharmacy',
      orderQuantity: 12500,
      estimatedValue: 85000,
      requestedDiscount: '15%',
      medicines: ['Paracetamol', 'Amoxicillin', 'Metformin']
    }
  },
  {
    id: 'NOT015',
    type: 'urgent_request',
    priority: 'urgent',
    title: 'Critical Patient Medicine Access',
    message: 'URGENT: Special authorization needed for rare disease medication import. Patient requires immediate treatment.',
    fromUser: 'ZM001',
    fromUserRole: 'pharmacy',
    timestamp: '2025-06-27T14:45:00Z',
    isRead: false,
    requiresAction: true,
    actionType: 'approve',
    relatedId: 'RARE-MED-2025-001',
    metadata: {
      pharmacyName: 'Lusaka Medical Centre',
      medicationType: 'Rare Disease Treatment',
      patientCondition: 'Critical',
      medicationName: 'Enzyme Replacement Therapy',
      importCountry: 'South Africa'
    }
  }
];

// Enhanced advertising data
export interface AdvertisingNetwork {
  id: string;
  name: string;
  type: 'internal' | 'apace_integration';
  countries: {
    country: string;
    pharmacyCount: number;
    reach: number;
    avgCostPerPharmacy: number;
  }[];
  totalReach: number;
  description: string;
}

export const advertisingNetworks: AdvertisingNetwork[] = [
  {
    id: 'internal_network',
    name: 'GoApace Internal Network',
    type: 'internal',
    countries: [
      { country: 'Zimbabwe', pharmacyCount: 156, reach: 95, avgCostPerPharmacy: 2.5 },
      { country: 'Zambia', pharmacyCount: 89, reach: 87, avgCostPerPharmacy: 2.8 },
      { country: 'Namibia', pharmacyCount: 67, reach: 78, avgCostPerPharmacy: 3.2 }
    ],
    totalReach: 312,
    description: 'Advertise to pharmacies registered on GoApace platform'
  },
  {
    id: 'apace_integration',
    name: 'Apace Network Integration',
    type: 'apace_integration',
    countries: [
      { country: 'Zimbabwe', pharmacyCount: 2047, reach: 1834, avgCostPerPharmacy: 1.8 },
      { country: 'Zambia', pharmacyCount: 1456, reach: 1298, avgCostPerPharmacy: 2.0 },
      { country: 'Namibia', pharmacyCount: 892, reach: 756, avgCostPerPharmacy: 2.3 },
      { country: 'Botswana', pharmacyCount: 634, reach: 567, avgCostPerPharmacy: 2.4 },
      { country: 'Malawi', pharmacyCount: 1123, reach: 987, avgCostPerPharmacy: 1.9 }
    ],
    totalReach: 5442,
    description: 'Extensive network via Apace integration across Southern Africa'
  }
];

export interface AdCampaign {
  id: string;
  name: string;
  productId: string;
  productName: string;
  countries: string[];
  networkType: 'internal' | 'apace_integration' | 'both';
  targetPharmacies: number;
  duration: number; // days
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
  ctr: number; // click-through rate
  cvr: number; // conversion rate
  costPerConversion: number;
  billPaid: boolean;
  createdAt?: string; // Optional timestamp for new campaign detection
  adContent: {
    title: string;
    description: string;
    imageUrl: string;
    customImageUrl?: string;
    ctaText: string;
    promoBox?: {
      enabled: boolean;
      text: string;
      backgroundColor: string;
      textColor: string;
      position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    };
  };
}

export const mockAdCampaigns: AdCampaign[] = [
  {
    id: 'AD001',
    name: 'Paracetamol Summer Promotion',
    productId: 'PROD001',
    productName: 'Paracetamol 500mg',
    countries: ['Zimbabwe', 'Zambia'],
    networkType: 'both',
    targetPharmacies: 450,
    duration: 30,
    startDate: '2025-06-01',
    endDate: '2025-06-30',
    budget: 1250.00,
    spent: 987.50,
    impressions: 12450,
    clicks: 892,
    conversions: 156,
    status: 'active',
    ctr: 7.17,
    cvr: 17.49,
    costPerConversion: 6.33,
    billPaid: true,
    adContent: {
      title: 'Premium Pain Relief - Paracetamol 500mg',
      description: 'Trusted by healthcare professionals. Fast-acting pain relief for your patients.',
      imageUrl: '/images/medicines.png',
      ctaText: 'Order Now',
      promoBox: {
        enabled: true,
        text: '20% OFF',
        backgroundColor: '#ff6b6b',
        textColor: '#ffffff',
        position: 'top-right'
      }
    }
  },
  {
    id: 'AD002',
    name: 'Amoxicillin Awareness Campaign',
    productId: 'PROD002',
    productName: 'Amoxicillin 250mg',
    countries: ['Zimbabwe', 'Namibia'],
    networkType: 'apace_integration',
    targetPharmacies: 1200,
    duration: 45,
    startDate: '2025-06-15',
    endDate: '2025-07-30',
    budget: 2800.00,
    spent: 1456.75,
    impressions: 18900,
    clicks: 1234,
    conversions: 234,
    status: 'active',
    ctr: 6.53,
    cvr: 18.96,
    costPerConversion: 6.22,
    billPaid: false,
    adContent: {
      title: 'Reliable Antibiotic Treatment',
      description: 'High-quality Amoxicillin for effective bacterial infection treatment.',
      imageUrl: '/images/medicines.png',
      ctaText: 'Learn More',
      promoBox: {
        enabled: true,
        text: 'NEW',
        backgroundColor: '#4ecdc4',
        textColor: '#ffffff',
        position: 'top-left'
      }
    }
  }
];

// Sample pending approvals
export const mockPendingApprovals: PendingApproval[] = [
  {
    id: 'APP001',
    type: 'pharmacy_registration',
    requestedBy: 'sales003',
    requestDate: '2025-06-27T09:30:00Z',
    status: 'pending',
    data: {
      name: 'Kabwe Medical Pharmacy',
      registrationNumber: 'ZM-PHM-003',
      country: 'Zambia',
      city: 'Kabwe',
      address: '789 Central Street, Kabwe',
      phone: '+260977789003',
      email: 'info@kabwemed.zm',
      contactPerson: 'Dr. Patricia Banda'
    }
  },
  {
    id: 'APP002',
    type: 'pharmacy_update',
    requestedBy: 'ZW001',
    requestDate: '2025-06-27T08:15:00Z',
    status: 'pending',
    data: {
      id: 'ZW001',
      creditLimit: 75000,
      reason: 'Increased order volume and reliable payment history'
    }
  }
];

// Comprehensive Products Data
export const mockProducts: Product[] = [
  {
    id: 'PROD001',
    name: 'Paracetamol 500mg Tablets',
    genericName: 'Paracetamol',
    manufacturer: 'Pharma Corp Ltd',
    category: 'Analgesics',
    dosageForm: 'Tablet',
    strength: '500mg',
    packSize: 20,
    batchNumber: 'PC001-2025',
    expiryDate: '2026-12-31',
    stockQuantity: 2500,
    reorderLevel: 500,
    unitPrice: 12.50,
    wholesalePrice: 8.75,
    location: 'A1-B3',
    imageUrl: '/images/medicines.png',
    barcode: '123456789012',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-01-15',
    updatedAt: '2025-06-25'
  },
  {
    id: 'PROD002',
    name: 'Amoxicillin 500mg Capsules',
    genericName: 'Amoxicillin',
    manufacturer: 'MedTech Industries',
    category: 'Antibiotics',
    dosageForm: 'Capsule',
    strength: '500mg',
    packSize: 21,
    batchNumber: 'AMX002-2025',
    expiryDate: '2026-08-15',
    stockQuantity: 1800,
    reorderLevel: 400,
    unitPrice: 25.00,
    wholesalePrice: 18.50,
    location: 'B2-C1',
    imageUrl: '/images/medicines.png',
    barcode: '123456789013',
    isControlled: false,
    requiresPrescription: true,
    createdAt: '2024-02-10',
    updatedAt: '2025-06-20'
  },
  {
    id: 'PROD003',
    name: 'Metformin 850mg Tablets',
    genericName: 'Metformin',
    manufacturer: 'Diabetes Care Pharma',
    category: 'Diabetes',
    dosageForm: 'Tablet',
    strength: '850mg',
    packSize: 30,
    batchNumber: 'MET003-2025',
    expiryDate: '2027-03-20',
    stockQuantity: 3200,
    reorderLevel: 600,
    unitPrice: 35.00,
    wholesalePrice: 26.25,
    location: 'C1-D2',
    imageUrl: '/images/medicines.png',
    barcode: '123456789014',
    isControlled: false,
    requiresPrescription: true,
    createdAt: '2024-03-05',
    updatedAt: '2025-06-18'
  },
  {
    id: 'PROD004',
    name: 'Omeprazole 20mg Capsules',
    genericName: 'Omeprazole',
    manufacturer: 'GastroHealth Ltd',
    category: 'Antacids',
    dosageForm: 'Capsule',
    strength: '20mg',
    packSize: 14,
    batchNumber: 'OME004-2025',
    expiryDate: '2026-11-10',
    stockQuantity: 1500,
    reorderLevel: 300,
    unitPrice: 18.75,
    wholesalePrice: 14.25,
    location: 'D2-A1',
    imageUrl: '/images/medicines.png',
    barcode: '123456789015',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-04-12',
    updatedAt: '2025-06-22'
  },
  {
    id: 'PROD005',
    name: 'Aspirin 75mg Tablets',
    genericName: 'Acetylsalicylic Acid',
    manufacturer: 'CardioMed Pharma',
    category: 'Cardiovascular',
    dosageForm: 'Tablet',
    strength: '75mg',
    packSize: 28,
    batchNumber: 'ASP005-2025',
    expiryDate: '2026-09-30',
    stockQuantity: 900,
    reorderLevel: 200,
    unitPrice: 15.50,
    wholesalePrice: 11.75,
    location: 'A2-B1',
    imageUrl: '/images/medicines.png',
    barcode: '123456789016',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-05-18',
    updatedAt: '2025-06-26'
  },
  {
    id: 'PROD006',
    name: 'Multivitamin Complex',
    genericName: 'Multivitamin',
    manufacturer: 'VitaLife Supplements',
    category: 'Vitamins',
    dosageForm: 'Tablet',
    strength: 'Mixed',
    packSize: 60,
    batchNumber: 'MVT006-2025',
    expiryDate: '2027-01-15',
    stockQuantity: 750,
    reorderLevel: 150,
    unitPrice: 22.00,
    wholesalePrice: 16.50,
    location: 'E1-F2',
    imageUrl: '/images/medicines.png',
    barcode: '123456789017',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-06-01',
    updatedAt: '2025-06-24'
  },
  {
    id: 'PROD007',
    name: 'Morphine 10mg Injection',
    genericName: 'Morphine Sulfate',
    manufacturer: 'Critical Care Pharma',
    category: 'Analgesics',
    dosageForm: 'Injection',
    strength: '10mg/ml',
    packSize: 5,
    batchNumber: 'MOR007-2025',
    expiryDate: '2025-12-31',
    stockQuantity: 200,
    reorderLevel: 50,
    unitPrice: 125.00,
    wholesalePrice: 95.00,
    location: 'SECURE-A1',
    imageUrl: '/images/medicines.png',
    barcode: '123456789018',
    isControlled: true,
    requiresPrescription: true,
    createdAt: '2024-01-20',
    updatedAt: '2025-06-15'
  },
  {
    id: 'PROD008',
    name: 'Insulin Glargine 100U/ml',
    genericName: 'Insulin Glargine',
    manufacturer: 'Diabetes Solutions Inc',
    category: 'Diabetes',
    dosageForm: 'Injection',
    strength: '100U/ml',
    packSize: 1,
    batchNumber: 'INS008-2025',
    expiryDate: '2025-08-30',
    stockQuantity: 450,
    reorderLevel: 100,
    unitPrice: 85.00,
    wholesalePrice: 65.00,
    location: 'COLD-B2',
    imageUrl: '/images/medicines.png',
    barcode: '123456789019',
    isControlled: false,
    requiresPrescription: true,
    createdAt: '2024-02-28',
    updatedAt: '2025-06-20'
  },
  {
    id: 'PROD009',
    name: 'Metformin 850mg Tablets',
    genericName: 'Metformin Hydrochloride',
    manufacturer: 'DiabetoCare Pharmaceuticals',
    category: 'Antidiabetics',
    dosageForm: 'Tablets',
    strength: '850mg',
    packSize: 100,
    batchNumber: 'MET009-2025',
    expiryDate: '2026-11-30',
    stockQuantity: 800,
    reorderLevel: 150,
    unitPrice: 12.50,
    wholesalePrice: 9.75,
    location: 'A3-15',
    imageUrl: '/images/medicines.png',
    barcode: '123456789020',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-01-15',
    updatedAt: '2025-06-22'
  },
  {
    id: 'PROD010',
    name: 'Glimepiride 2mg Tablets',
    genericName: 'Glimepiride',
    manufacturer: 'DiabetoCare Pharmaceuticals',
    category: 'Antidiabetics',
    dosageForm: 'Tablets',
    strength: '2mg',
    packSize: 30,
    batchNumber: 'GLI010-2025',
    expiryDate: '2026-09-15',
    stockQuantity: 600,
    reorderLevel: 100,
    unitPrice: 18.75,
    wholesalePrice: 14.50,
    location: 'A3-16',
    imageUrl: '/images/medicines.png',
    barcode: '123456789021',
    isControlled: false,
    requiresPrescription: true,
    createdAt: '2024-02-10',
    updatedAt: '2025-06-21'
  },
  {
    id: 'PROD011',
    name: 'Omeprazole 20mg Capsules',
    genericName: 'Omeprazole',
    manufacturer: 'GastroHealth Solutions',
    category: 'Gastrointestinal',
    dosageForm: 'Capsules',
    strength: '20mg',
    packSize: 28,
    batchNumber: 'OME011-2025',
    expiryDate: '2026-12-31',
    stockQuantity: 750,
    reorderLevel: 120,
    unitPrice: 15.25,
    wholesalePrice: 11.80,
    location: 'B2-08',
    imageUrl: '/images/medicines.png',
    barcode: '123456789022',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-01-20',
    updatedAt: '2025-06-20'
  },
  {
    id: 'PROD012',
    name: 'Loperamide 2mg Tablets',
    genericName: 'Loperamide Hydrochloride',
    manufacturer: 'GastroHealth Solutions',
    category: 'Gastrointestinal',
    dosageForm: 'Tablets',
    strength: '2mg',
    packSize: 12,
    batchNumber: 'LOP012-2025',
    expiryDate: '2026-10-15',
    stockQuantity: 400,
    reorderLevel: 80,
    unitPrice: 8.50,
    wholesalePrice: 6.25,
    location: 'B2-09',
    imageUrl: '/images/medicines.png',
    barcode: '123456789023',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-03-05',
    updatedAt: '2025-06-19'
  },
  {
    id: 'PROD013',
    name: 'Ibuprofen 400mg Tablets',
    genericName: 'Ibuprofen',
    manufacturer: 'AntiInflam Pharmaceuticals',
    category: 'NSAIDs',
    dosageForm: 'Tablets',
    strength: '400mg',
    packSize: 24,
    batchNumber: 'IBU013-2025',
    expiryDate: '2026-08-20',
    stockQuantity: 950,
    reorderLevel: 200,
    unitPrice: 6.75,
    wholesalePrice: 5.00,
    location: 'C1-12',
    imageUrl: '/images/medicines.png',
    barcode: '123456789024',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-01-10',
    updatedAt: '2025-06-23'
  },
  {
    id: 'PROD014',
    name: 'Diclofenac 50mg Tablets',
    genericName: 'Diclofenac Sodium',
    manufacturer: 'AntiInflam Pharmaceuticals',
    category: 'NSAIDs',
    dosageForm: 'Tablets',
    strength: '50mg',
    packSize: 20,
    batchNumber: 'DIC014-2025',
    expiryDate: '2026-07-10',
    stockQuantity: 720,
    reorderLevel: 150,
    unitPrice: 9.25,
    wholesalePrice: 7.00,
    location: 'C1-13',
    imageUrl: '/images/medicines.png',
    barcode: '123456789025',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-02-15',
    updatedAt: '2025-06-22'
  },
  {
    id: 'PROD015',
    name: 'Cetirizine 10mg Tablets',
    genericName: 'Cetirizine Hydrochloride',
    manufacturer: 'AllergyRelief Corp',
    category: 'Antihistamines',
    dosageForm: 'Tablets',
    strength: '10mg',
    packSize: 30,
    batchNumber: 'CET015-2025',
    expiryDate: '2026-12-25',
    stockQuantity: 650,
    reorderLevel: 120,
    unitPrice: 11.50,
    wholesalePrice: 8.75,
    location: 'D1-05',
    imageUrl: '/images/medicines.png',
    barcode: '123456789026',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-01-25',
    updatedAt: '2025-06-21'
  },
  {
    id: 'PROD016',
    name: 'Loratadine 10mg Tablets',
    genericName: 'Loratadine',
    manufacturer: 'AllergyRelief Corp',
    category: 'Antihistamines',
    dosageForm: 'Tablets',
    strength: '10mg',
    packSize: 10,
    batchNumber: 'LOR016-2025',
    expiryDate: '2026-11-18',
    stockQuantity: 550,
    reorderLevel: 100,
    unitPrice: 7.80,
    wholesalePrice: 5.90,
    location: 'D1-06',
    imageUrl: '/images/medicines.png',
    barcode: '123456789027',
    isControlled: false,
    requiresPrescription: false,
    createdAt: '2024-03-12',
    updatedAt: '2025-06-20'
  }
];

// Comprehensive Orders Data with proper product references
export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    orderNumber: 'GO-2025-001',
    pharmacyId: 'ZW001',
    pharmacyName: 'Harare Central Pharmacy',
    wholesalerId: 'WS001',
    salesRepId: 'SR001',
    items: [
      {
        id: 'ITM001',
        productId: 'PROD001',
        productName: 'Paracetamol 500mg Tablets',
        quantity: 50,
        unitPrice: 8.75,
        totalPrice: 437.50,
        discount: 0,
        batchNumber: 'PC001-2025',
        expiryDate: '2026-12-31'
      },
      {
        id: 'ITM002',
        productId: 'PROD002',
        productName: 'Amoxicillin 500mg Capsules',
        quantity: 30,
        unitPrice: 18.50,
        totalPrice: 555.00,
        discount: 0,
        batchNumber: 'AMX002-2025',
        expiryDate: '2026-08-15'
      }
    ],
    subtotal: 992.50,
    taxAmount: 149.38,
    shippingCost: 25.00,
    totalAmount: 1166.88,
    currency: 'USD',
    status: 'delivered',
    orderDate: '2025-06-20T09:30:00Z',
    expectedDelivery: '2025-06-22T17:00:00Z',
    actualDelivery: '2025-06-22T14:30:00Z',
    shippingAddress: '123 Samora Machel Avenue, Harare CBD, Zimbabwe',
    billingAddress: '123 Samora Machel Avenue, Harare CBD, Zimbabwe',
    paymentMethod: 'Credit Account',
    paymentStatus: 'paid',
    notes: 'Urgent delivery completed successfully',
    priority: 'high',
    isTenderOrder: false
  },
  {
    id: 'ORD009',
    orderNumber: 'GO-TENDER-2025-001',
    pharmacyId: 'GOV001',
    pharmacyName: 'Ministry of Health - Central Medical Stores',
    wholesalerId: 'WS001',
    salesRepId: 'SR003',
    items: [
      {
        id: 'ITM009',
        productId: 'PROD001',
        productName: 'Paracetamol 500mg Tablets',
        quantity: 2000,
        unitPrice: 7.50,
        totalPrice: 15000.00,
        discount: 12,
        batchNumber: 'PC001-2025',
        expiryDate: '2026-12-31'
      },
      {
        id: 'ITM010',
        productId: 'PROD002',
        productName: 'Amoxicillin 500mg Capsules',
        quantity: 3000,
        unitPrice: 16.75,
        totalPrice: 50250.00,
        discount: 15,
        batchNumber: 'AMX002-2025',
        expiryDate: '2026-08-15'
      },
      {
        id: 'ITM011',
        productId: 'PROD003',
        productName: 'Metformin 850mg Tablets',
        quantity: 2000,
        unitPrice: 23.75,
        totalPrice: 47500.00,
        discount: 15,
        batchNumber: 'MET003-2025',
        expiryDate: '2027-03-20'
      }
    ],
    subtotal: 135250.00,
    taxAmount: 0,
    shippingCost: 0,
    totalAmount: 114962.50, // After 15% bulk discount
    currency: 'USD',
    status: 'processing',
    orderDate: '2025-06-15T08:00:00Z',
    expectedDelivery: '2025-07-01T17:00:00Z',
    shippingAddress: 'Ministry of Health Procurement Department, Harare, Zimbabwe',
    billingAddress: 'Ministry of Health Procurement Department, Harare, Zimbabwe',
    paymentMethod: 'Government Purchase Order',
    paymentStatus: 'approved',
    notes: 'Government tender order - Annual medical supplies procurement',
    priority: 'high',
    isTenderOrder: true,
    tenderReference: 'MOH-TENDER-2025-MED-001'
  },
  {
    id: 'ORD010',
    orderNumber: 'GO-TENDER-2025-002',
    pharmacyId: 'GOV002',
    pharmacyName: 'Provincial Hospital - Lusaka',
    wholesalerId: 'WS001',
    salesRepId: 'SR004',
    items: [
      {
        id: 'ITM012',
        productId: 'PROD007',
        productName: 'Morphine 10mg Injection',
        quantity: 100,
        unitPrice: 85.50,
        totalPrice: 8550.00,
        discount: 10,
        batchNumber: 'MOR007-2025',
        expiryDate: '2025-12-31'
      },
      {
        id: 'ITM013',
        productId: 'PROD008',
        productName: 'Insulin Glargine 100U/ml',
        quantity: 200,
        unitPrice: 58.50,
        totalPrice: 11700.00,
        discount: 10,
        batchNumber: 'INS008-2025',
        expiryDate: '2025-08-30'
      }
    ],
    subtotal: 20250.00,
    taxAmount: 0,
    shippingCost: 0,
    totalAmount: 18225.00, // After 10% discount
    currency: 'USD',
    status: 'confirmed',
    orderDate: '2025-06-18T10:15:00Z',
    expectedDelivery: '2025-06-30T17:00:00Z',
    shippingAddress: 'Provincial Hospital, Independence Avenue, Lusaka, Zambia',
    billingAddress: 'Provincial Hospital, Independence Avenue, Lusaka, Zambia',
    paymentMethod: 'Hospital Credit',
    paymentStatus: 'approved',
    notes: 'Critical care medicines for hospital operations',
    priority: 'urgent',
    isTenderOrder: true,
    tenderReference: 'PH-TENDER-2025-CRIT-001'
  },
  {
    id: 'ORD011',
    orderNumber: 'ZW-2025-011',
    pharmacyId: 'ZW002',
    pharmacyName: 'Chitungwiza Community Pharmacy',
    wholesalerId: 'WS001',
    salesRepId: 'SR002',
    items: [
      {
        id: 'ITM014',
        productId: 'PROD009',
        productName: 'Metformin 850mg Tablets',
        quantity: 150,
        unitPrice: 12.50,
        totalPrice: 1875.00,
        discount: 5,
        batchNumber: 'MET009-2025',
        expiryDate: '2026-11-30'
      },
      {
        id: 'ITM015',
        productId: 'PROD011',
        productName: 'Omeprazole 20mg Capsules',
        quantity: 80,
        unitPrice: 15.25,
        totalPrice: 1220.00,
        discount: 5,
        batchNumber: 'OME011-2025',
        expiryDate: '2026-12-31'
      }
    ],
    subtotal: 3095.00,
    taxAmount: 464.25,
    shippingCost: 35.00,
    totalAmount: 3439.75,
    currency: 'USD',
    status: 'delivered',
    orderDate: '2025-06-22T11:30:00Z',
    expectedDelivery: '2025-06-24T16:00:00Z',
    actualDelivery: '2025-06-24T13:45:00Z',
    shippingAddress: '456 Chitungwiza Main Road, Chitungwiza, Zimbabwe',
    billingAddress: '456 Chitungwiza Main Road, Chitungwiza, Zimbabwe',
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'paid',
    notes: 'Diabetes and gastro medications restocking',
    priority: 'medium',
    isTenderOrder: false
  },
  {
    id: 'ORD012',
    orderNumber: 'ZM-2025-012',
    pharmacyId: 'ZM002',
    pharmacyName: 'Ndola Copper Belt Pharmacy',
    wholesalerId: 'WS001',
    salesRepId: 'SR001',
    items: [
      {
        id: 'ITM016',
        productId: 'PROD013',
        productName: 'Ibuprofen 400mg Tablets',
        quantity: 200,
        unitPrice: 6.75,
        totalPrice: 1350.00,
        discount: 8,
        batchNumber: 'IBU013-2025',
        expiryDate: '2026-08-20'
      },
      {
        id: 'ITM017',
        productId: 'PROD015',
        productName: 'Cetirizine 10mg Tablets',
        quantity: 120,
        unitPrice: 11.50,
        totalPrice: 1380.00,
        discount: 8,
        batchNumber: 'CET015-2025',
        expiryDate: '2026-12-25'
      }
    ],
    subtotal: 2730.00,
    taxAmount: 409.50,
    shippingCost: 45.00,
    totalAmount: 2966.10,
    currency: 'USD',
    status: 'shipped',
    orderDate: '2025-06-23T14:15:00Z',
    expectedDelivery: '2025-06-26T17:00:00Z',
    shippingAddress: '789 Broadway Street, Ndola, Zambia',
    billingAddress: '789 Broadway Street, Ndola, Zambia',
    paymentMethod: 'Credit Account',
    paymentStatus: 'approved',
    notes: 'Pain relief and allergy medications for seasonal demand',
    priority: 'medium',
    isTenderOrder: false
  },
  {
    id: 'ORD013',
    orderNumber: 'NA-2025-013',
    pharmacyId: 'NA001',
    pharmacyName: 'Windhoek Central Pharmacy',
    wholesalerId: 'WS001',
    salesRepId: 'SR004',
    items: [
      {
        id: 'ITM018',
        productId: 'PROD010',
        productName: 'Glimepiride 2mg Tablets',
        quantity: 90,
        unitPrice: 18.75,
        totalPrice: 1687.50,
        discount: 6,
        batchNumber: 'GLI010-2025',
        expiryDate: '2026-09-15'
      },
      {
        id: 'ITM019',
        productId: 'PROD012',
        productName: 'Loperamide 2mg Tablets',
        quantity: 60,
        unitPrice: 8.50,
        totalPrice: 510.00,
        discount: 6,
        batchNumber: 'LOP012-2025',
        expiryDate: '2026-10-15'
      },
      {
        id: 'ITM020',
        productId: 'PROD014',
        productName: 'Diclofenac 50mg Tablets',
        quantity: 75,
        unitPrice: 9.25,
        totalPrice: 693.75,
        discount: 6,
        batchNumber: 'DIC014-2025',
        expiryDate: '2026-07-10'
      }
    ],
    subtotal: 2891.25,
    taxAmount: 433.69,
    shippingCost: 40.00,
    totalAmount: 3191.57,
    currency: 'USD',
    status: 'confirmed',
    orderDate: '2025-06-24T09:45:00Z',
    expectedDelivery: '2025-06-27T15:00:00Z',
    shippingAddress: '321 Independence Avenue, Windhoek, Namibia',
    billingAddress: '321 Independence Avenue, Windhoek, Namibia',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'pending',
    notes: 'Mixed pharmaceutical order for chronic conditions',
    priority: 'high',
    isTenderOrder: false
  },
  {
    id: 'ORD014',
    orderNumber: 'ZW-2025-014',
    pharmacyId: 'ZW003',
    pharmacyName: 'Bulawayo Medical Centre',
    wholesalerId: 'WS001',
    salesRepId: 'SR003',
    items: [
      {
        id: 'ITM021',
        productId: 'PROD016',
        productName: 'Loratadine 10mg Tablets',
        quantity: 100,
        unitPrice: 7.80,
        totalPrice: 780.00,
        discount: 4,
        batchNumber: 'LOR016-2025',
        expiryDate: '2026-11-18'
      }
    ],
    subtotal: 780.00,
    taxAmount: 117.00,
    shippingCost: 25.00,
    totalAmount: 848.80,
    currency: 'USD',
    status: 'processing',
    orderDate: '2025-06-24T16:20:00Z',
    expectedDelivery: '2025-06-28T14:00:00Z',
    shippingAddress: '654 Joshua Mqabuko Nkomo Street, Bulawayo, Zimbabwe',
    billingAddress: '654 Joshua Mqabuko Nkomo Street, Bulawayo, Zimbabwe',
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'pending',
    notes: 'Antihistamine restock for allergy season',
    priority: 'low',
    isTenderOrder: false
  },
  {
    id: 'ORD015',
    orderNumber: 'ZW-2025-015',
    pharmacyId: 'ZW001',
    pharmacyName: 'Harare Central Pharmacy',
    wholesalerId: 'WS001',
    salesRepId: 'SR001',
    items: [
      {
        id: 'ITM022',
        productId: 'PROD001',
        productName: 'Paracetamol 500mg Tablets',
        quantity: 500,
        unitPrice: 7.50,
        totalPrice: 3750.00,
        discount: 8,
        batchNumber: 'PC001-2025',
        expiryDate: '2026-12-31'
      },
      {
        id: 'ITM023',
        productId: 'PROD002',
        productName: 'Amoxicillin 500mg Capsules',
        quantity: 300,
        unitPrice: 12.50,
        totalPrice: 3750.00,
        discount: 8,
        batchNumber: 'AMX002-2025',
        expiryDate: '2026-08-15'
      }
    ],
    subtotal: 7500.00,
    taxAmount: 1125.00,
    shippingCost: 50.00,
    totalAmount: 7885.00,
    currency: 'USD',
    status: 'delivered',
    orderDate: '2025-05-15T10:30:00Z',
    expectedDelivery: '2025-05-18T16:00:00Z',
    actualDelivery: '2025-05-18T14:30:00Z',
    shippingAddress: '123 Samora Machel Avenue, Harare CBD, Zimbabwe',
    billingAddress: '123 Samora Machel Avenue, Harare CBD, Zimbabwe',
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'paid',
    notes: 'Monthly bulk restock - May 2025',
    priority: 'high',
    isTenderOrder: false
  },
  {
    id: 'ORD016',
    orderNumber: 'ZM-2025-016',
    pharmacyId: 'ZM001',
    pharmacyName: 'Lusaka Medical Suppliers',
    wholesalerId: 'WS001',
    salesRepId: 'SR002',
    items: [
      {
        id: 'ITM024',
        productId: 'PROD009',
        productName: 'Metformin 850mg Tablets',
        quantity: 200,
        unitPrice: 12.50,
        totalPrice: 2500.00,
        discount: 5,
        batchNumber: 'MET009-2025',
        expiryDate: '2026-11-30'
      },
      {
        id: 'ITM025',
        productId: 'PROD013',
        productName: 'Ibuprofen 400mg Tablets',
        quantity: 100,
        unitPrice: 6.75,
        totalPrice: 675.00,
        discount: 5,
        batchNumber: 'IBU013-2025',
        expiryDate: '2026-08-20'
      }
    ],
    subtotal: 3175.00,
    taxAmount: 476.25,
    shippingCost: 35.00,
    totalAmount: 3527.13,
    currency: 'USD',
    status: 'delivered',
    orderDate: '2025-05-20T14:15:00Z',
    expectedDelivery: '2025-05-23T17:00:00Z',
    actualDelivery: '2025-05-23T15:45:00Z',
    shippingAddress: '456 Cairo Road, Lusaka Central, Zambia',
    billingAddress: '456 Cairo Road, Lusaka Central, Zambia',
    paymentMethod: 'Credit Account',
    paymentStatus: 'paid',
    notes: 'Regular May order - diabetes and pain management',
    priority: 'medium',
    isTenderOrder: false
  }
];
