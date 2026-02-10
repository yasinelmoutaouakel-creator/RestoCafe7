import { createContext, useContext, useState, useEffect } from 'react';
import { initialUsers, ROLES, getData, saveData } from '../data/initialData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users] = useState(getData('users') || initialUsers);

  useEffect(() => {
    const saved = localStorage.getItem('app_currentUser');
    if (saved) setCurrentUser(JSON.parse(saved));
  }, []);

  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('app_currentUser', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('app_currentUser');
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      login, 
      logout,
      isAuthenticated: !!currentUser,
      isSuperAdmin: currentUser?.role === ROLES.SUPERADMIN,
      isServeur: currentUser?.role === ROLES.SERVEUR,
      isBarista: currentUser?.role === ROLES.BARISTA,
      isCuisinier: currentUser?.role === ROLES.CUISINIER,
      isCaissier: currentUser?.role === ROLES.CAISSIER,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
