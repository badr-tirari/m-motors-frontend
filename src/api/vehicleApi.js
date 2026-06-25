const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

function extractErrorMessage(data, fallback) {
  const message = data?.detail || fallback;
  return typeof message === "string" ? message : fallback;
}

/**
 * Appelle GET /vehicles avec les filtres fournis (US-03 / MMOT-9).
 * `filters` peut contenir : mode, brand, price_min, price_max, mileage_max, page, page_size.
 * Les clés absentes/vides ne sont pas envoyées.
 */
export async function searchVehicles(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, value);
    }
  });

  const response = await fetch(`${API_BASE_URL}/vehicles?${params.toString()}`);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, "Impossible de charger les véhicules."));
  }

  return data; // { items, total, page, page_size }
}

/**
 * Appelle GET /vehicles/{id} (US-04 / MMOT-10).
 */
export async function getVehicle(vehicleId) {
  const response = await fetch(`${API_BASE_URL}/vehicles/${vehicleId}`);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, "Véhicule introuvable."));
  }

  return data;
}
