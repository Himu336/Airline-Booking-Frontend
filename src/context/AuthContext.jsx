import React, { createContext, useContext, useState, useEffect } from 'react';
import jwt_decode from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('jwt_token') || null);
  const [loading, setLoading] = useState(true);

  // Load token/user from localStorage on app start
  useEffect(() => {
    const storedToken = localStorage.getItem('jwt_token');
    const storedUser = localStorage.getItem('user_data');
    if (storedToken) setToken(storedToken);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (storedToken) {
      try {
        const decoded = jwt_decode(storedToken);
        setUser(decoded);
      } catch (e) {
        // invalid token in storage; clear it
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_data');
        setToken(null);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  // Persist token/user in localStorage
  useEffect(() => {
    if (token) localStorage.setItem('jwt_token', token);
    else localStorage.removeItem('jwt_token');
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem('user_data', JSON.stringify(user));
    else localStorage.removeItem('user_data');
  }, [user]);

  const login = (userData, jwt) => {
    setUser(userData);
    setToken(jwt);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
