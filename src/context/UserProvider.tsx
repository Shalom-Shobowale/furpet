// context/UserProvider.tsx
import React, { useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import { UserContext } from './UserContext';

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [visitorCount, setVisitorCount] = useState<number>(1247);

  const incrementVisitorCount = () => {
    setVisitorCount((prev) => prev + 1);
  };

  return (
    <UserContext.Provider value={{ user, setUser, visitorCount, incrementVisitorCount }}>
      {children}
    </UserContext.Provider>
  );
};
