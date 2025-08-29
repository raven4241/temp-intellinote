import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const SERVER = import.meta.env.VITE_API_BASE_URL
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await fetch(`${SERVER}/api/auth/profile`, {
          credentials: 'include',
        });

        if (res.ok) {
          const userData = await res.json();
          localStorage.setItem('id', userData['id']);
          setUser(userData);
        }
      } catch (error) {
        console.error("Verification failed", error);
      } finally {
        setIsLoading(false);
      }
    };
    verifyUser();
  }, []);

  const login = (userData) => {
    localStorage.setItem('id', userData.id);
    setUser(userData); 
  };
  const logout = () => {
    localStorage.removeItem('id');
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily access the context
export const useAuth = () => useContext(AuthContext);