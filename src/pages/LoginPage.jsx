import { useState } from "react";
import { fetchCurrentUser, loginUser } from "../api/authApi";
import { useAuth } from "../auth/AuthContext";
import "./RegisterPage.css"; // styles "dossier-card" partagés entre Register et Login

const initialForm = { email: "", password: "" };

export default function LoginPage() {
  const { login, session, logout } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | submitting

  function handleChange(field) {
    return (event) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
      setError(null);
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);
    try {
      const { access_token } = await loginUser(form);
      const user = await fetchCurrentUser(access_token);
      login(access_token, user);
    } catch (err) {
      setError(err.message);
    } finally {
      setStatus("idle");
    }
  }

  if (session) {
    return (
      <main className="dossier-card" aria-live="polite">
        <div className="dossier-card__accent" />
        <p className="dossier-card__eyebrow">M-MOTORS · ESPACE CLIENT</p>
        <h1 className="dossier-card__title dossier-card__title--success">Connecté</h1>
        <p className="dossier-card__lead">
          Bienvenue, {session.user.full_name}.
        </p>
        <dl className="dossier-card__summary">
          <dt>Email</dt>
          <dd>{session.user.email}</dd>
          <dt>Profil</dt>
          <dd>{session.user.role === "admin" ? "Administrateur" : "Client"}</dd>
        </dl>
        <button type="button" className="btn-primary" style={{ marginTop: 20 }} onClick={logout}>
          Se déconnecter
        </button>
      </main>
    );
  }

  return (
    <main className="dossier-card">
      <div className="dossier-card__accent" />
      <p className="dossier-card__eyebrow">M-MOTORS · ESPACE CLIENT</p>
      <h1 className="dossier-card__title">Se connecter</h1>
      <p className="dossier-card__lead">Accédez à votre espace client pour suivre vos dossiers.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange("email")}
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Mot de passe</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange("password")}
          />
        </div>

        {error && (
          <p className="form__server-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
