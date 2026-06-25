import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

/**
 * Session en mémoire (token + profil). Volontairement non persistée
 * (pas de localStorage) à ce stade — US-02 ne demande que l'authentification
 * et la gestion des rôles, pas la persistance entre rechargements de page.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null); // { accessToken, user } | null

  function login(accessToken, user) {
    setSession({ accessToken, user });
  }

  function logout() {
    setSession(null);
  }

  return (
    <AuthContext.Provider value={{ session, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans un <AuthProvider>.");
  return ctx;
}
