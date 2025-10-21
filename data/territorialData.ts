// Territorial data structure for wholesaler admin access control
export interface Territory {
  id: string;
  name: string;
  countries: string[];
  regions: string[];
  wholesalerId: string;
  salesReps: string[];
  totalPharmacies: number;
  activePharmacies: number;
  totalRevenue: number;
  monthlyGrowth: number;
  coordinatorName: string;
  coordinatorEmail: string;
  lastSyncTime: string;
}

export interface WholesalerAdmin {
  id: string;
  name: string;
  email: string;
  role: 'regional_manager' | 'territory_coordinator' | 'senior_wholesaler';
  territories: string[];
  permissions: {
    viewAnalytics: boolean;
    manageInventory: boolean;
    manageSalesReps: boolean;
    approveOrders: boolean;
    submitRequests: boolean;
  };
  approvalLimits: {
    maxOrderValue: number;
    maxDiscountPercent: number;
    maxCreditLimit: number;
  };
}

export interface ApprovalRequest {
  id: string;
  requestType: 'territory_expansion' | 'sales_rep_assignment' | 'product_addition' | 'credit_increase' | 'discount_approval' | 'pricing_change';
  requesterId: string;
  requesterName: string;
  territoryId: string;
  title: string;
  description: string;
  businessJustification: string;
  currentValue?: any;
  requestedValue: any;
  estimatedImpact: {
    revenue?: number;
    pharmacies?: number;
    timeline?: string;
  };
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'requires_modification';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  comments?: string;
  attachments?: string[];
  metadata?: Record<string, any>;
}

// Territorial assignments and permissions
export const territorialAssignments: Territory[] = [
  {
    id: 'TERR001',
    name: 'Southern Africa Hub',
    countries: ['Zimbabwe', 'Zambia', 'Namibia', 'Botswana'],
    regions: ['Harare Metropolitan', 'Bulawayo', 'Lusaka', 'Ndola', 'Windhoek', 'Gaborone'],
    wholesalerId: 'WS001',
    salesReps: ['SR001', 'SR002', 'SR003'],
    totalPharmacies: 342,
    activePharmacies: 318,
    totalRevenue: 2847650.00,
    monthlyGrowth: 12.4,
    coordinatorName: 'Samuel Mukamuri',
    coordinatorEmail: 'samuel.mukamuri@goapace.com',
    lastSyncTime: '2025-06-30T17:45:00Z'
  },
  {
    id: 'TERR002', 
    name: 'East Africa Operations',
    countries: ['Kenya', 'Uganda', 'Tanzania'],
    regions: ['Nairobi', 'Kampala', 'Dar es Salaam', 'Mombasa'],
    wholesalerId: 'WS002',
    salesReps: ['SR004', 'SR005'],
    totalPharmacies: 278,
    activePharmacies: 251,
    totalRevenue: 1956780.00,
    monthlyGrowth: 8.7,
    coordinatorName: 'Grace Odhiambo',
    coordinatorEmail: 'grace.odhiambo@goapace.com',
    lastSyncTime: '2025-06-30T17:30:00Z'
  },
  {
    id: 'TERR003',
    name: 'West Africa Division',
    countries: ['Ghana', 'Nigeria', 'Ivory Coast'],
    regions: ['Accra', 'Lagos', 'Abidjan', 'Kumasi'],
    wholesalerId: 'WS003',
    salesReps: ['SR006', 'SR007', 'SR008'],
    totalPharmacies: 445,
    activePharmacies: 423,
    totalRevenue: 3124890.00,
    monthlyGrowth: 15.2,
    coordinatorName: 'Kwame Asante',
    coordinatorEmail: 'kwame.asante@goapace.com',
    lastSyncTime: '2025-06-30T17:50:00Z'
  }
];

export const wholesalerAdmins: WholesalerAdmin[] = [
  {
    id: 'WA001',
    name: 'Samuel Mukamuri',
    email: 'samuel.mukamuri@goapace.com',
    role: 'regional_manager',
    territories: ['TERR001'],
    permissions: {
      viewAnalytics: true,
      manageInventory: true,
      manageSalesReps: true,
      approveOrders: true,
      submitRequests: true
    },
    approvalLimits: {
      maxOrderValue: 50000,
      maxDiscountPercent: 15,
      maxCreditLimit: 25000
    }
  },
  {
    id: 'WA002',
    name: 'Grace Odhiambo', 
    email: 'grace.odhiambo@goapace.com',
    role: 'territory_coordinator',
    territories: ['TERR002'],
    permissions: {
      viewAnalytics: true,
      manageInventory: true,
      manageSalesReps: false,
      approveOrders: true,
      submitRequests: true
    },
    approvalLimits: {
      maxOrderValue: 30000,
      maxDiscountPercent: 10,
      maxCreditLimit: 15000
    }
  }
];

export const pendingApprovalRequests: ApprovalRequest[] = [
  {
    id: 'REQ001',
    requestType: 'territory_expansion',
    requesterId: 'WA001',
    requesterName: 'Samuel Mukamuri',
    territoryId: 'TERR001',
    title: 'Expand Territory to Include Malawi Operations',
    description: 'Request to add Malawi (Lilongwe, Blantyre regions) to Southern Africa Hub territory for better market coverage',
    businessJustification: 'Significant untapped pharmacy market in Malawi with 156 potential pharmacy partners identified. Cross-border logistics efficiency with existing Zambia operations.',
    requestedValue: {
      newCountries: ['Malawi'],
      newRegions: ['Lilongwe', 'Blantyre'],
      estimatedPharmacies: 156,
      requiredSalesReps: 2
    },
    estimatedImpact: {
      revenue: 450000,
      pharmacies: 156,
      timeline: '6 months'
    },
    priority: 'high',
    status: 'pending',
    submittedAt: '2025-06-30T08:30:00Z',
    metadata: {
      marketResearch: 'completed',
      competitorAnalysis: 'completed',
      logisticsAssessment: 'in_progress'
    }
  },
  {
    id: 'REQ002',
    requestType: 'sales_rep_assignment',
    requesterId: 'WA001',
    requesterName: 'Samuel Mukamuri',
    territoryId: 'TERR001',
    title: 'Assign Additional Sales Rep for Namibia Region',
    description: 'Request to assign a dedicated sales representative for northern Namibia regions to improve pharmacy coverage and support',
    businessJustification: 'Current sales rep coverage in Namibia is stretched thin. Northern regions showing 23% growth potential but limited by sales support capacity.',
    currentValue: {
      currentSalesReps: ['SR003'],
      currentCoverage: '65%'
    },
    requestedValue: {
      newSalesRep: 'Peter Kalenga',
      targetRegions: ['Oshakati', 'Ondangwa', 'Rundu'],
      expectedCoverage: '95%'
    },
    estimatedImpact: {
      revenue: 180000,
      pharmacies: 45,
      timeline: '3 months'
    },
    priority: 'medium',
    status: 'under_review',
    submittedAt: '2025-06-29T14:20:00Z',
    reviewedAt: '2025-06-30T09:15:00Z',
    reviewedBy: 'admin_user',
    comments: 'HR reviewing candidate qualifications. Logistics team assessing travel requirements.'
  },
  {
    id: 'REQ003',
    requestType: 'credit_increase',
    requesterId: 'WA001',
    requesterName: 'Samuel Mukamuri',
    territoryId: 'TERR001',
    title: 'Increase Credit Limit for Harare Central Pharmacy',
    description: 'Request to increase credit limit for high-performing pharmacy partner to support their expansion plans',
    businessJustification: 'Harare Central Pharmacy has consistently maintained excellent payment history (99.8% on-time payments over 24 months). They are opening 3 new branches and need increased credit facility.',
    currentValue: {
      currentCreditLimit: 15000,
      utilizationRate: '89%',
      paymentHistory: '99.8%'
    },
    requestedValue: {
      newCreditLimit: 35000,
      justification: '3 new branches opening Q3 2025'
    },
    estimatedImpact: {
      revenue: 75000,
      timeline: '2 months'
    },
    priority: 'high',
    status: 'pending',
    submittedAt: '2025-06-30T11:45:00Z'
  }
];

// Helper functions for territorial data filtering
export const getTerritoriesByWholesaler = (wholesalerId: string): Territory[] => {
  return territorialAssignments.filter(territory => territory.wholesalerId === wholesalerId);
};

export const getPharmaciesByTerritory = (territoryId: string, allPharmacies: any[]) => {
  const territory = territorialAssignments.find(t => t.id === territoryId);
  if (!territory) return [];
  
  return allPharmacies.filter(pharmacy => 
    territory.countries.includes(pharmacy.country)
  );
};

export const getOrdersByTerritory = (territoryId: string, allOrders: any[]) => {
  const territory = territorialAssignments.find(t => t.id === territoryId);
  if (!territory) return [];
  
  const territoryPharmacies = getPharmaciesByTerritory(territoryId, []);
  const pharmacyIds = territoryPharmacies.map(p => p.id);
  
  return allOrders.filter(order => 
    pharmacyIds.includes(order.pharmacyId) || 
    territory.salesReps.includes(order.salesRepId)
  );
};

export const getInventoryByTerritory = (territoryId: string, allProducts: any[]) => {
  const territory = territorialAssignments.find(t => t.id === territoryId);
  if (!territory) return [];
  
  // Filter products by territory-specific demand patterns
  return allProducts.filter(product => {
    // This could be enhanced with territory-specific product demand data
    return true; // For now, all products are available to all territories
  });
};
