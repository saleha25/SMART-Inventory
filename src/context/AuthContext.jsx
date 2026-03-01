import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Dummy users
    const users = [
      { email: "admin@gmail.com", password: "123456", role: "admin" },
      { email: "manager@gmail.com", password: "123456", role: "manager" },
      { email: "staff@gmail.com", password: "123456", role: "staff" },
    ];

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      return { success: true };
    }

    return { success: false };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);