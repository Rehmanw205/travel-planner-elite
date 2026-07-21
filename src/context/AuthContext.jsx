import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

// AuthContext-i birbaşa export edirik ki, ehtiyac olan yerlərdə import etmək mümkün olsun
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (emailOrUserData, password) => {
    try {
      let userData = null;

      if (typeof emailOrUserData === 'object' && emailOrUserData !== null) {
        userData = emailOrUserData;
      } else if (password) {
        const res = await api.get(`/users?email=${emailOrUserData}&password=${password}`);
        if (res.data && res.data.length > 0) {
          userData = res.data[0];
        } else {
          throw new Error('Invalid email or password');
        }
      }

      if (userData) {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return userData;
      }
    } catch (err) {
      throw new Error('Daxil olunan məlumatlar yanlışdır.');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);