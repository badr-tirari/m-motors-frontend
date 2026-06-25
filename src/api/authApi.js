const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

function extractErrorMessage(data, fallback) {
  const message =
    data?.detail ||
    (Array.isArray(data?.detail) ? data.detail.map((d) => d.msg).join(", ") : null) ||
    fallback;
  return typeof message === "string" ? message : fallback;
}

/**
 * Appelle POST /auth/register (US-01 / MMOT-7).
 * Lance une erreur avec le message du backend en cas d'échec
 * (email déjà utilisé, validation, etc.) pour que l'UI puisse l'afficher.
 */
export async function registerUser({ fullName, email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      full_name: fullName,
      email,
      password,
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, "Une erreur est survenue. Réessayez."));
  }

  return data;
}

/**
 * Appelle POST /auth/login (US-02 / MMOT-8).
 * Retourne { access_token, token_type }.
 */
export async function loginUser({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, "Connexion impossible. Réessayez."));
  }

  return data;
}

/**
 * Appelle GET /auth/me avec le token JWT — récupère le profil courant
 * (et donc le rôle client/admin) associé au token.
 */
export async function fetchCurrentUser(accessToken) {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, "Session invalide."));
  }

  return data;
}
