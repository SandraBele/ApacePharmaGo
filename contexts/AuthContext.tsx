import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AuthState, User } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Partial<User>) => Promise<boolean>;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'SET_LOADING'; payload: boolean };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: undefined,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: undefined,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: undefined,
};

// Demo users for authentication simulation with proper user roles
const demoUsers: User[] = [
  {
    id: '1',
    email: 'admin@goapace.com',
    name: 'System Administrator',
    role: 'admin',
    company: 'GoApace Systems',
    phone: '+263777000001',
    address: 'Centurion Mall, Office LG134, Centurion, South Africa',
    verified: true,
    createdAt: '2024-01-01T00:00:00Z',
    lastLogin: '2025-06-24T10:00:00Z',
  },
  {
    id: '2',
    email: 'wholesaler@demo.com',
    name: 'Global Pharma Wholesaler',
    role: 'wholesaler',
    company: 'Global Pharma Ltd',
    phone: '+263777659601',
    address: '123 Industrial Road, Harare, Zimbabwe',
    verified: true,
    createdAt: '2024-01-01T00:00:00Z',
    lastLogin: '2025-06-24T10:00:00Z',
  },
  {
    id: '3',
    email: 'pharmacy@demo.com',
    name: 'Central Medical Services',
    role: 'pharmacy',
    company: 'Central Medical Services Ltd',
    phone: '+263712345678',
    address: '456 Medical Avenue, Harare, Zimbabwe',
    verified: true,
    createdAt: '2024-01-15T00:00:00Z',
    lastLogin: '2025-06-24T09:30:00Z',
  },
  {
    id: '4',
    email: 'sales@demo.com',
    name: 'John Mutindi',
    role: 'sales_rep',
    company: 'Global Pharma Ltd',
    phone: '+263787654321',
    address: 'Territory: Harare Central',
    verified: true,
    createdAt: '2024-02-01T00:00:00Z',
    lastLogin: '2025-06-24T08:15:00Z',
  },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check for stored authentication
    const storedAuth = localStorage.getItem('goapace_auth');
    if (storedAuth) {
      try {
        const { user, token } = JSON.parse(storedAuth);
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
      } catch (error) {
        localStorage.removeItem('goapace_auth');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo authentication logic
    const user = demoUsers.find(u => u.email === email);
    
    if (user && (password === 'demo123' || password === 'secure@2024')) {
      const token = `goapace_${Date.now()}_${Math.random()}`;
      const authData = { user, token };
      
      localStorage.setItem('goapace_auth', JSON.stringify(authData));
      dispatch({ type: 'LOGIN_SUCCESS', payload: authData });
      return true;
    } else {
      dispatch({ type: 'LOGIN_FAILURE' });
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('goapace_auth');
    dispatch({ type: 'LOGOUT' });
  };

  const register = async (userData: Partial<User>): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true });

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Demo registration logic
    const newUser: User = {
      id: `user_${Date.now()}`,
      email: userData.email || '',
      name: userData.name || '',
      role: userData.role || 'pharmacy',
      company: userData.company,
      phone: userData.phone,
      address: userData.address,
      verified: false,
      createdAt: new Date().toISOString(),
    };

    const token = `goapace_${Date.now()}_${Math.random()}`;
    const authData = { user: newUser, token };
    
    localStorage.setItem('goapace_auth', JSON.stringify(authData));
    dispatch({ type: 'LOGIN_SUCCESS', payload: authData });
    dispatch({ type: 'SET_LOADING', payload: false });
    return true;
  };

  const updateProfile = async (userData: Partial<User>): Promise<boolean> => {
    if (!state.user) return false;

    dispatch({ type: 'SET_LOADING', payload: true });

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const updatedUser = { ...state.user, ...userData };
    const authData = { user: updatedUser, token: state.token || '' };
    
    localStorage.setItem('goapace_auth', JSON.stringify(authData));
    dispatch({ type: 'UPDATE_USER', payload: updatedUser });
    dispatch({ type: 'SET_LOADING', payload: false });
    return true;
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      logout,
      register,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
