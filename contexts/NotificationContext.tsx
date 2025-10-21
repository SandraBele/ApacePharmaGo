import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Notification {
  id: string;
  type: 'order_approval' | 'order_update' | 'system_alert' | 'user_message' | 'territory_request' | 'credit_request' | 'stock_alert' | 'info' | 'success' | 'warning' | 'error';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  message: string;
  fromUser: string;
  fromUserRole: 'pharmacy' | 'wholesaler' | 'sales_rep' | 'admin' | 'system';
  targetRole: 'pharmacy' | 'wholesaler' | 'admin' | 'all';
  timestamp: string;
  isRead: boolean;
  requiresAction: boolean;
  actionType?: 'approve' | 'review' | 'respond';
  relatedId?: string;
  relatedType?: 'order' | 'pharmacy' | 'user' | 'territory' | 'telehealth' | 'patient' | 'team' | 'quote';
  metadata?: Record<string, any>;
}

export interface OrderApprovalRequest {
  id: string;
  orderId: string;
  orderNumber: string;
  pharmacyId: string;
  pharmacyName: string;
  wholesalerId: string;
  amount: number;
  requestType: 'large_order' | 'credit_limit_exceeded' | 'new_customer' | 'special_discount';
  requestedBy: string;
  requestedAt: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
  approvedBy?: string;
  approvedAt?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  orderApprovals: OrderApprovalRequest[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: (targetRole: string) => void;
  addOrderApprovalRequest: (request: Omit<OrderApprovalRequest, 'id' | 'requestedAt' | 'status'>) => void;
  approveOrder: (requestId: string, approvedBy: string, notes?: string) => void;
  rejectOrder: (requestId: string, rejectedBy: string, notes?: string) => void;
  getNotificationsByRole: (role: string) => Notification[];
  getUnreadCount: (role: string) => number;
  getOrderApprovalsByStatus: (status: string) => OrderApprovalRequest[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

const generateId = () => `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize with some mock data
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'notif_001',
      type: 'order_approval',
      priority: 'high',
      title: 'Order Approval Required',
      message: 'Large order from Harare Central Pharmacy requires admin approval - $25,430.50',
      fromUser: 'harare.central@pharmacy.co.zw',
      fromUserRole: 'pharmacy',
      targetRole: 'admin',
      timestamp: '2025-06-30T18:30:00Z',
      isRead: false,
      requiresAction: true,
      actionType: 'approve',
      relatedId: 'order_789',
      relatedType: 'order',
      metadata: {
        orderNumber: 'GO-2025-789',
        amount: 25430.50,
        pharmacyName: 'Harare Central Pharmacy'
      }
    },
    {
      id: 'notif_002',
      type: 'order_approval',
      priority: 'medium',
      title: 'Credit Limit Exceeded',
      message: 'Ndola Pharmacy order exceeds credit limit by $3,200. Requires approval.',
      fromUser: 'ndola.pharmacy@mail.zm',
      fromUserRole: 'pharmacy',
      targetRole: 'admin',
      timestamp: '2025-06-30T17:45:00Z',
      isRead: false,
      requiresAction: true,
      actionType: 'approve',
      relatedId: 'order_790',
      relatedType: 'order',
      metadata: {
        orderNumber: 'GO-2025-790',
        amount: 15200.00,
        creditLimit: 12000.00,
        excess: 3200.00
      }
    },
    {
      id: 'notif_003',
      type: 'territory_request',
      priority: 'medium',
      title: 'Territory Expansion Request',
      message: 'Request to expand Southern Africa territory to include Malawi operations',
      fromUser: 'samuel.mukamuri@goapace.com',
      fromUserRole: 'wholesaler',
      targetRole: 'admin',
      timestamp: '2025-06-30T16:20:00Z',
      isRead: false,
      requiresAction: true,
      actionType: 'review',
      relatedId: 'terr_req_001',
      relatedType: 'territory'
    },
    {
      id: 'notif_004',
      type: 'order_update',
      priority: 'low',
      title: 'Order Approved',
      message: 'Your order GO-2025-785 has been approved and is being processed',
      fromUser: 'admin@goapace.com',
      fromUserRole: 'admin',
      targetRole: 'pharmacy',
      timestamp: '2025-06-30T15:30:00Z',
      isRead: false,
      requiresAction: false,
      relatedId: 'order_785',
      relatedType: 'order'
    },
    {
      id: 'notif_005',
      type: 'stock_alert',
      priority: 'urgent',
      title: 'Critical Stock Alert',
      message: 'Paracetamol 500mg tablets below minimum threshold (50 units remaining)',
      fromUser: 'system@goapace.com',
      fromUserRole: 'system',
      targetRole: 'wholesaler',
      timestamp: '2025-06-30T14:15:00Z',
      isRead: false,
      requiresAction: true,
      actionType: 'review',
      metadata: {
        productName: 'Paracetamol 500mg Tablets',
        currentStock: 50,
        minimumThreshold: 100
      }
    }
  ]);

  const [orderApprovals, setOrderApprovals] = useState<OrderApprovalRequest[]>([
    {
      id: 'approval_001',
      orderId: 'order_789',
      orderNumber: 'GO-2025-789',
      pharmacyId: 'ZW001',
      pharmacyName: 'Harare Central Pharmacy',
      wholesalerId: 'WS001',
      amount: 25430.50,
      requestType: 'large_order',
      requestedBy: 'harare.central@pharmacy.co.zw',
      requestedAt: '2025-06-30T18:30:00Z',
      priority: 'high',
      status: 'pending',
      notes: 'Order exceeds standard approval threshold. Customer has excellent payment history.'
    },
    {
      id: 'approval_002',
      orderId: 'order_790',
      orderNumber: 'GO-2025-790',
      pharmacyId: 'ZM002',
      pharmacyName: 'Ndola Pharmacy',
      wholesalerId: 'WS001',
      amount: 15200.00,
      requestType: 'credit_limit_exceeded',
      requestedBy: 'ndola.pharmacy@mail.zm',
      requestedAt: '2025-06-30T17:45:00Z',
      priority: 'medium',
      status: 'pending',
      notes: 'Customer requesting temporary credit limit increase for Q3 stock preparation.'
    }
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('goapace_notifications');
      if (stored) {
        setNotifications(JSON.parse(stored));
      }
      
      const storedApprovals = localStorage.getItem('goapace_order_approvals');
      if (storedApprovals) {
        setOrderApprovals(JSON.parse(storedApprovals));
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  }, []);

  // Save to localStorage whenever notifications change
  useEffect(() => {
    try {
      localStorage.setItem('goapace_notifications', JSON.stringify(notifications));
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem('goapace_order_approvals', JSON.stringify(orderApprovals));
    } catch (error) {
      console.error('Error saving order approvals:', error);
    }
  }, [orderApprovals]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: generateId(),
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = (targetRole: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        (notif.targetRole === targetRole || notif.targetRole === 'all') 
          ? { ...notif, isRead: true } 
          : notif
      )
    );
  };

  const addOrderApprovalRequest = (request: Omit<OrderApprovalRequest, 'id' | 'requestedAt' | 'status'>) => {
    const newRequest: OrderApprovalRequest = {
      ...request,
      id: generateId(),
      requestedAt: new Date().toISOString(),
      status: 'pending'
    };
    setOrderApprovals(prev => [newRequest, ...prev]);

    // Also add a notification for the admin
    addNotification({
      type: 'order_approval',
      priority: request.priority,
      title: 'Order Approval Required',
      message: `${request.requestType.replace('_', ' ')} from ${request.pharmacyName} - $${request.amount.toLocaleString()}`,
      fromUser: request.requestedBy,
      fromUserRole: 'pharmacy',
      targetRole: 'admin',
      isRead: false,
      requiresAction: true,
      actionType: 'approve',
      relatedId: request.orderId,
      relatedType: 'order',
      metadata: {
        orderNumber: request.orderNumber,
        amount: request.amount,
        pharmacyName: request.pharmacyName
      }
    });
  };

  const approveOrder = (requestId: string, approvedBy: string, notes?: string) => {
    setOrderApprovals(prev => 
      prev.map(request => 
        request.id === requestId 
          ? { 
              ...request, 
              status: 'approved' as const,
              approvedBy,
              approvedAt: new Date().toISOString(),
              notes: notes || request.notes
            } 
          : request
      )
    );

    // Find the request to get details for notification
    const request = orderApprovals.find(r => r.id === requestId);
    if (request) {
      // Send notification back to pharmacy
      addNotification({
        type: 'order_update',
        priority: 'medium',
        title: 'Order Approved',
        message: `Your order ${request.orderNumber} has been approved and is being processed`,
        fromUser: approvedBy,
        fromUserRole: 'admin',
        targetRole: 'pharmacy',
        isRead: false,
        requiresAction: false,
        relatedId: request.orderId,
        relatedType: 'order',
        metadata: {
          orderNumber: request.orderNumber,
          approvedBy,
          approvedAt: new Date().toISOString()
        }
      });
    }
  };

  const rejectOrder = (requestId: string, rejectedBy: string, notes?: string) => {
    setOrderApprovals(prev => 
      prev.map(request => 
        request.id === requestId 
          ? { 
              ...request, 
              status: 'rejected' as const,
              approvedBy: rejectedBy,
              approvedAt: new Date().toISOString(),
              notes: notes || request.notes
            } 
          : request
      )
    );

    // Find the request to get details for notification
    const request = orderApprovals.find(r => r.id === requestId);
    if (request) {
      // Send notification back to pharmacy
      addNotification({
        type: 'order_update',
        priority: 'high',
        title: 'Order Requires Modification',
        message: `Your order ${request.orderNumber} requires modifications before approval`,
        fromUser: rejectedBy,
        fromUserRole: 'admin',
        targetRole: 'pharmacy',
        isRead: false,
        requiresAction: true,
        actionType: 'review',
        relatedId: request.orderId,
        relatedType: 'order',
        metadata: {
          orderNumber: request.orderNumber,
          rejectedBy,
          rejectedAt: new Date().toISOString(),
          reason: notes
        }
      });
    }
  };

  const getNotificationsByRole = (role: string) => {
    return notifications.filter(notif => 
      notif.targetRole === role || notif.targetRole === 'all'
    );
  };

  const getUnreadCount = (role: string) => {
    return notifications.filter(notif => 
      !notif.isRead && (notif.targetRole === role || notif.targetRole === 'all')
    ).length;
  };

  const getOrderApprovalsByStatus = (status: string) => {
    return orderApprovals.filter(approval => approval.status === status);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      orderApprovals,
      addNotification,
      markAsRead,
      markAllAsRead,
      addOrderApprovalRequest,
      approveOrder,
      rejectOrder,
      getNotificationsByRole,
      getUnreadCount,
      getOrderApprovalsByStatus
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
