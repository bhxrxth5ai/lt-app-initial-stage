import { User } from '@/types/powerLine';
import { useState } from 'react';

const mockAdmins = [
  {
    email: 'admin@powerlines.com',
    password: 'admin123',
    user: {
      id: 'admin1',
      email: 'admin@powerlines.com',
      name: 'System Administrator',
      role: 'admin' as const,
    }
  },
  {
    email: 'tech@powerlines.com',
    password: 'tech123',
    user: {
      id: 'tech1',
      email: 'tech@powerlines.com',
      name: 'Field Technician',
      role: 'technician' as const,
    }
  }
];

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const admin = mockAdmins.find(a => a.email === email && a.password === password);
    
    if (admin) {
      setUser(admin.user);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    login,
    logout,
  };
}