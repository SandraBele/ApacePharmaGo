import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface BusinessUnit {
  id: string;
  name: string;
  description: string;
  region: string;
  manager: string;
  createdAt: string;
  isActive: boolean;
  color: string;
}

interface BusinessUnitsContextType {
  businessUnits: BusinessUnit[];
  addBusinessUnit: (unit: Omit<BusinessUnit, 'id' | 'createdAt'>) => void;
  updateBusinessUnit: (id: string, updates: Partial<BusinessUnit>) => void;
  deleteBusinessUnit: (id: string) => void;
  getBusinessUnitById: (id: string) => BusinessUnit | undefined;
}

const BusinessUnitsContext = createContext<BusinessUnitsContextType | undefined>(undefined);

// Initial business units
const initialBusinessUnits: BusinessUnit[] = [
  {
    id: 'BU001',
    name: 'Southern Africa Division',
    description: 'Covers South Africa, Zimbabwe, Botswana, and Namibia',
    region: 'Southern Africa',
    manager: 'Sarah Johnson',
    createdAt: '2024-01-15',
    isActive: true,
    color: '#10B981'
  },
  {
    id: 'BU002',
    name: 'East Africa Division',
    description: 'Covers Kenya, Tanzania, Uganda, and Rwanda',
    region: 'East Africa',
    manager: 'Michael Chen',
    createdAt: '2024-01-20',
    isActive: true,
    color: '#3B82F6'
  },
  {
    id: 'BU003',
    name: 'West Africa Division',
    description: 'Covers Nigeria, Ghana, Senegal, and Ivory Coast',
    region: 'West Africa',
    manager: 'Amara Okafor',
    createdAt: '2024-02-01',
    isActive: true,
    color: '#8B5CF6'
  },
  {
    id: 'BU004',
    name: 'Central Africa Division',
    description: 'Covers Cameroon, Chad, Central African Republic',
    region: 'Central Africa',
    manager: 'Pierre Mbaka',
    createdAt: '2024-02-10',
    isActive: true,
    color: '#F59E0B'
  },
  {
    id: 'BU005',
    name: 'Hospital Networks Division',
    description: 'Specialized unit for large hospital chains and networks',
    region: 'Cross-Regional',
    manager: 'Dr. Maria Santos',
    createdAt: '2024-03-01',
    isActive: true,
    color: '#EF4444'
  },
  {
    id: 'BU006',
    name: 'Retail Pharmacy Division',
    description: 'Independent pharmacies and small chains',
    region: 'Cross-Regional',
    manager: 'James Wilson',
    createdAt: '2024-03-15',
    isActive: true,
    color: '#06B6D4'
  }
];

export const BusinessUnitsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>(() => {
    // Try to load from localStorage, fallback to initial data
    const stored = localStorage.getItem('goapace-business-units');
    return stored ? JSON.parse(stored) : initialBusinessUnits;
  });

  const saveToStorage = (units: BusinessUnit[]) => {
    localStorage.setItem('goapace-business-units', JSON.stringify(units));
  };

  const addBusinessUnit = (unit: Omit<BusinessUnit, 'id' | 'createdAt'>) => {
    const newUnit: BusinessUnit = {
      ...unit,
      id: `BU${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    const updatedUnits = [...businessUnits, newUnit];
    setBusinessUnits(updatedUnits);
    saveToStorage(updatedUnits);
  };

  const updateBusinessUnit = (id: string, updates: Partial<BusinessUnit>) => {
    const updatedUnits = businessUnits.map(unit =>
      unit.id === id ? { ...unit, ...updates } : unit
    );
    setBusinessUnits(updatedUnits);
    saveToStorage(updatedUnits);
  };

  const deleteBusinessUnit = (id: string) => {
    const updatedUnits = businessUnits.filter(unit => unit.id !== id);
    setBusinessUnits(updatedUnits);
    saveToStorage(updatedUnits);
  };

  const getBusinessUnitById = (id: string) => {
    return businessUnits.find(unit => unit.id === id);
  };

  return (
    <BusinessUnitsContext.Provider value={{
      businessUnits,
      addBusinessUnit,
      updateBusinessUnit,
      deleteBusinessUnit,
      getBusinessUnitById
    }}>
      {children}
    </BusinessUnitsContext.Provider>
  );
};

export const useBusinessUnits = () => {
  const context = useContext(BusinessUnitsContext);
  if (context === undefined) {
    throw new Error('useBusinessUnits must be used within a BusinessUnitsProvider');
  }
  return context;
};
