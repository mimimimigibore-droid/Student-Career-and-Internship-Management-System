import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("career-token")) {
      setLoading(false);
      return;
    }
    authService
      .getCurrentUser()
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => {
        localStorage.removeItem("career-token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function signIn(values) {
    const result = await authService.login(values);
    localStorage.setItem("career-token", result.token);
    setUser(result.user);
  }

  async function signUp(values) {
    const result = await authService.register(values);
    localStorage.setItem("career-token", result.token);
    setUser(result.user);
  }

  function signOut() {
    localStorage.removeItem("career-token");
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, signIn, signUp, signOut, setUser }),
    [user, loading]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
