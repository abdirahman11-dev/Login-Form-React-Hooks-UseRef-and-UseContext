import { createContext, useContext, useState } from "react";

// 1. Create the context
export const AuthContext = createContext(null);

// 2. Provider component — wraps the app and holds auth state
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = logged out
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fake login: accepts any email + password (min 6 chars)
  const login = (email, password) => {
    setLoading(true);
    setError("");

    return new Promise((resolve) => {
      setTimeout(() => {
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          resolve(false);
        } else {
          setUser({ email });
          setLoading(false);
          resolve(true);
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    setError("");
  };

  return (
    <AuthContext.Provider value={{ user, error, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook — makes consuming the context easy
export function useAuth() {
  return useContext(AuthContext);
}
