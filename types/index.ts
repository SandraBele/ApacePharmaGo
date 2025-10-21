// Core Types for GoApace Healthcare Portal

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'wholesaler' | 'pharmacy' | 'sales_rep' | 'admin';
  avatar?: string;
  company?: string;
  phone?: string;
  address?: string;
  verified: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'medicines' | 'sundries' | 'reagents' | 'apparatus';
  sku: string;
  price: number;
  unit: string;
  stock: number;
  minStock: number;
  manufacturer: string;
  manufacturerCountry: string;
  location: string;
  image?: string;
  wholesalerId: string;
  active: boolean;
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;
  supportsCustomQuote: boolean;
  bulkDiscounts?: { minQuantity: number; discountPercent: number }[];
  rating?: number;
  reviews?: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  pharmacyId: string;
  pharmacyName: string;
  wholesalerId: string;
  salesRepId?: string;
  items: OrderItem[];
  status: 'pending' | 'accepted' | 'rejected' | 'processing' | 'shipped' | 'in_transit' | 'delivered' | 'cancelled';
  totalAmount: number;
  orderDate: string;
  deliveryDate?: string;
  notes?: string;
  deliveryAddress: string;
  paymentMethod: 'cash' | 'transfer' | 'credit';
  trackingNumber?: string;
  // Enhanced tracking fields
  tracking?: OrderTracking;
  receiptConfirmation?: ReceiptConfirmation;
  issues?: OrderIssue[];
  returnRequest?: ReturnRequest;
}

export interface OrderTracking {
  currentStep: 'placed' | 'confirmed' | 'packed' | 'dispatched' | 'in_transit' | 'out_for_delivery' | 'delivered';
  steps: TrackingStep[];
  estimatedDelivery?: string;
  carrier?: string;
  lastUpdate: string;
}

export interface TrackingStep {
  status: 'placed' | 'confirmed' | 'packed' | 'dispatched' | 'in_transit' | 'out_for_delivery' | 'delivered';
  timestamp: string;
  location?: string;
  description: string;
  completed: boolean;
}

export interface ReceiptConfirmation {
  isConfirmed: boolean;
  confirmedBy?: string;
  confirmationDate?: string;
  condition: 'perfect' | 'damaged' | 'partial' | 'incorrect';
  notes?: string;
  photos?: string[];
}

export interface OrderIssue {
  id: string;
  type: 'damaged' | 'missing' | 'wrong_item' | 'expired' | 'quality' | 'other';
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  reportedDate: string;
  status: 'reported' | 'investigating' | 'resolved' | 'rejected';
  resolution?: string;
  affectedItems?: string[];
}

export interface ReturnRequest {
  id: string;
  requestDate: string;
  reason: 'damaged' | 'expired' | 'wrong_item' | 'quality_issue' | 'overstocked' | 'other';
  items: ReturnItem[];
  status: 'requested' | 'approved' | 'rejected' | 'collected' | 'refunded';
  notes?: string;
  photos?: string[];
  refundAmount?: number;
  collectionDate?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  manufacturer?: string;
  location?: string;
}

export interface ReturnItem {
  productId: string;
  productName: string;
  quantity: number;
  reason: string;
  condition: 'unopened' | 'opened' | 'damaged' | 'expired';
}

export interface CartItem {
  product: Product;
  quantity: number;
  customQuoteRequested?: boolean;
  notes?: string;
}

export interface CheckoutData {
  businessInfo: {
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
    hasVAT: boolean;
    vatNumber: string;
    businessType: 'pharmacy' | 'clinic' | 'hospital' | 'laboratory' | 'other';
  };
  invoiceInfo: {
    emailInvoice: boolean;
    invoiceEmail: string;
  };
  cardDetails: {
    cardholderName: string;
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    billingZip: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  billingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    sameBillingAsShipping: boolean;
  };
  paymentMethod: 'credit_card' | 'bank_transfer' | 'paypal' | 'cash_on_delivery' | 'net_30_terms';
  specialInstructions: string;
}

export interface QuoteRequest {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  notes: string;
  requestedBy: string;
  status: 'pending' | 'quoted' | 'accepted' | 'rejected';
  quotedPrice?: number;
  validUntil?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesRep {
  id: string;
  name: string;
  email: string;
  phone: string;
  wholesalerId: string;
  territory: string;
  active: boolean;
  joinDate: string;
}

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  image?: string;
  targetAudience: 'all' | 'pharmacy' | 'doctor' | 'lab';
  region?: string;
  active: boolean;
  startDate: string;
  endDate: string;
  wholesalerId: string;
  clicks: number;
  impressions: number;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  activeProducts: number;
  totalCustomers: number;
  monthlyGrowth: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

// Telehealth System Types
export interface TelehealthPatient {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  dateOfBirth: string;
  medicalRecord: string;
  lastVisit?: string;
  nextAppointment?: string;
  status: 'active' | 'inactive';
  notes: PatientNote[];
  prescriptions: Prescription[];
  consultationHistory: ConsultationHistory[];
}

export interface PatientNote {
  id: string;
  date: string;
  content: string;
  type: 'diagnosis' | 'treatment' | 'follow-up' | 'general';
  practitioner: string;
  isPrivate: boolean;
}

export interface Prescription {
  id: string;
  date: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  practitioner: string;
  status: 'active' | 'completed' | 'discontinued';
}

export interface ConsultationHistory {
  id: string;
  date: string;
  duration: number;
  type: 'video' | 'phone' | 'chat';
  practitioner: string;
  summary: string;
  recordings?: string;
  status: 'completed' | 'cancelled' | 'no-show';
}

export interface TelehealthPractitioner {
  id: string;
  name: string;
  email: string;
  specialty: string;
  avatar?: string;
  isActive: boolean;
  consultationsToday: number;
  totalPatients: number;
  rating: number;
  joinedDate: string;
  lastActive: string;
  telehealthAccess: boolean;
}

export interface TelehealthSession {
  id: string;
  patientId: string;
  patientName: string;
  practitionerId: string;
  practitionerName: string;
  scheduledTime: string;
  duration: number;
  type: 'video' | 'phone' | 'chat';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  sessionLink?: string;
  recordingUrl?: string;
  notes?: string;
}

export interface TelehealthCalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'consultation' | 'follow-up' | 'blocked';
  patientId?: string;
  practitionerId: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  isRecurring: boolean;
  meetingLink?: string;
}

// Task Management System Types
export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';
  assignedTo: string; // User ID
  assignedBy: string; // User ID
  assignedToName: string;
  assignedByName: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  category: TaskCategory;
  location?: string;
  estimatedDuration?: number; // in minutes
  actualDuration?: number; // in minutes
  notes: TaskNote[];
  attachments: TaskAttachment[];
  subtasks: SubTask[];
  relatedOrders?: string[]; // Order IDs
  relatedCustomers?: string[]; // Customer IDs
  relatedProducts?: string[]; // Product IDs
  progress: number; // 0-100
  tags: string[];
}

export type TaskType = 
  | 'customer_visit'
  | 'order_follow_up'
  | 'product_demo'
  | 'market_research'
  | 'inventory_check'
  | 'quality_inspection'
  | 'customer_training'
  | 'compliance_audit'
  | 'supplier_meeting'
  | 'territory_expansion'
  | 'promotional_campaign'
  | 'customer_onboarding'
  | 'payment_collection'
  | 'competitor_analysis'
  | 'regulatory_submission'
  | 'emergency_response'
  | 'maintenance'
  | 'delivery_coordination'
  | 'customer_support'
  | 'sales_presentation';

export type TaskCategory = 
  | 'sales'
  | 'customer_service'
  | 'operations'
  | 'compliance'
  | 'marketing'
  | 'logistics'
  | 'quality_assurance'
  | 'finance'
  | 'emergency'
  | 'training'
  | 'administration';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  completedAt?: string;
  assignedTo?: string;
}

export interface TaskNote {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  type: 'update' | 'issue' | 'solution' | 'general';
  isPrivate: boolean;
}

export interface TaskAttachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  type: TaskType;
  category: TaskCategory;
  estimatedDuration: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  defaultSubtasks: string[];
  requiredFields: string[];
  isActive: boolean;
  createdBy: string;
  departmentRestriction?: string[];
}

export interface TaskStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  tasksThisWeek: number;
  completionRate: number;
  averageCompletionTime: number;
  tasksByCategory: { [key in TaskCategory]: number };
  tasksByPriority: { [key in 'low' | 'medium' | 'high' | 'urgent']: number };
  tasksByStatus: { [key in Task['status']]: number };
  topPerformers: {
    userId: string;
    userName: string;
    completedTasks: number;
    completionRate: number;
  }[];
}