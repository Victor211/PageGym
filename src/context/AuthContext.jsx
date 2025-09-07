import React, { createContext, useState, useContext } from 'react';

// 1. Crear el contexto
const AuthContext = createContext();

// 2. Crear un hook personalizado para usar el contexto más fácilmente
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Crear el proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Aquí guardaremos la info del usuario

  // Simulación de inicio de sesión
  const login = (userData) => {
    // En una aplicación real, aquí harías una llamada a tu API
    // para verificar las credenciales. 
    // Por ahora, solo guardamos los datos del usuario simulado.
    const simulatedUser = { 
      id: 1, 
      name: 'Juan Pérez', 
      email: userData.email,
      membership: 'Premium',
      nextPayment: '2025-08-28', // Cambiado para que falten pocos días
      paymentHistory: [
        { id: 'pay_1', date: '2025-08-15', amount: '120.000 Gs.', plan: 'Plan Mensual', status: 'Pagado' },
        { id: 'pay_2', date: '2025-07-15', amount: '120.000 Gs.', plan: 'Plan Mensual', status: 'Pagado' },
        { id: 'pay_3', date: '2025-06-15', amount: '120.000 Gs.', plan: 'Plan Mensual', status: 'Pagado' },
        { id: 'pay_4', date: '2025-05-15', amount: '120.000 Gs.', plan: 'Plan Mensual', status: 'Pagado' }
      ]
    };
    setUser(simulatedUser);
  };

  // Cierre de sesión
  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isLoggedIn: !!user, // Devuelve true si hay un usuario, false si no
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
