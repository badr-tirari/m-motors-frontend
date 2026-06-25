const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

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
    const message =
      data?.detail ||
      (Array.isArray(data?.detail) ? data.detail.map((d) => d.msg).join(", ") : null) ||
      "Une erreur est survenue. Réessayez.";
    throw new Error(typeof message === "string" ? message : "Une erreur est survenue.");
  }

  return data;
}
