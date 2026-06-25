import { useState } from "react";
import RegisterPage from "./RegisterPage";
import LoginPage from "./LoginPage";
import "../App.css";

export default function AccountPage() {
  const [tab, setTab] = useState("login"); // "login" | "register"

  return (
    <div className="auth-shell">
      <nav className="auth-tabs" aria-label="Navigation compte">
        <button
          type="button"
          className={tab === "login" ? "auth-tabs__btn auth-tabs__btn--active" : "auth-tabs__btn"}
          onClick={() => setTab("login")}
        >
          Se connecter
        </button>
        <button
          type="button"
          className={tab === "register" ? "auth-tabs__btn auth-tabs__btn--active" : "auth-tabs__btn"}
          onClick={() => setTab("register")}
        >
          Créer un compte
        </button>
      </nav>
      {tab === "login" ? <LoginPage /> : <RegisterPage />}
    </div>
  );
}
