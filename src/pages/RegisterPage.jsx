import { useState } from "react";
import { registerUser } from "../api/authApi";
import "./RegisterPage.css";

const initialForm = { fullName: "", email: "", password: "" };

function validate(form) {
  const errors = {};
  if (form.fullName.trim().length < 2) {
    errors.fullName = "Indiquez votre nom complet.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Adresse email invalide.";
  }
  if (form.password.length < 8) {
    errors.password = "8 caractères minimum.";
  }
  return errors;
}

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [createdUser, setCreatedUser] = useState(null);

  function handleChange(field) {
    return (event) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setServerError(null);
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerError(null);
    try {
      const user = await registerUser(form);
      setCreatedUser(user);
      setStatus("success");
    } catch (err) {
      setServerError(err.message);
      setStatus("idle");
    }
  }

  if (status === "success" && createdUser) {
    return (
      <main className="dossier-card" aria-live="polite">
        <div className="dossier-card__accent" />
        <p className="dossier-card__eyebrow">M-MOTORS · ESPACE CLIENT</p>
        <h1 className="dossier-card__title dossier-card__title--success">Compte créé</h1>
        <p className="dossier-card__lead">
          Bienvenue, {createdUser.full_name}. Vous pouvez maintenant rechercher un véhicule et
          déposer un dossier d'achat ou de location.
        </p>
        <dl className="dossier-card__summary">
          <dt>Email</dt>
          <dd>{createdUser.email}</dd>
          <dt>Profil</dt>
          <dd>{createdUser.role === "admin" ? "Administrateur" : "Client"}</dd>
        </dl>
      </main>
    );
  }

  return (
    <main className="dossier-card">
      <div className="dossier-card__accent" />
      <p className="dossier-card__eyebrow">M-MOTORS · ESPACE CLIENT</p>
      <h1 className="dossier-card__title">Créer votre compte</h1>
      <p className="dossier-card__lead">
        Indispensable pour rechercher un véhicule et déposer un dossier d'achat ou de location.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="fullName">Nom complet</label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && (
            <p className="field__error" id="fullName-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p className="field__error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange("password")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : "password-hint"}
          />
          {errors.password ? (
            <p className="field__error" id="password-error">
              {errors.password}
            </p>
          ) : (
            <p className="field__hint" id="password-hint">
              8 caractères minimum.
            </p>
          )}
        </div>

        {serverError && (
          <p className="form__server-error" role="alert">
            {serverError}
          </p>
        )}

        <button type="submit" className="btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Création en cours…" : "Créer mon compte"}
        </button>
      </form>
    </main>
  );
}
