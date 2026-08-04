import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tata_user');
    return saved ? JSON.parse(saved) : { email: 'cliente@exemplo.com', name: 'Família do Tatá' };
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('tata_admin_mode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('tata_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('tata_admin_mode', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  const loginWithEmail = (email, name) => {
    setUser({ email, name: name || 'Cliente do Tatá' });
  };

  const toggleAdminMode = () => {
    setIsAdmin(prev => !prev);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loginWithEmail,
      isAdmin,
      toggleAdminMode
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
