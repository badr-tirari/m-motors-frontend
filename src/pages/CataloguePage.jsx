import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchVehicles } from "../api/vehicleApi";
import "./CataloguePage.css";

const initialFilters = { mode: "", brand: "", price_min: "", price_max: "", mileage_max: "" };
const PAGE_SIZE = 9;

function formatPrice(vehicle) {
  if (vehicle.mode === "rental") {
    return `${Number(vehicle.monthly_price_eur).toLocaleString("fr-FR")} € / mois`;
  }
  return `${Number(vehicle.price_eur).toLocaleString("fr-FR")} €`;
}

export default function CataloguePage() {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ items: [], total: 0 });
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    searchVehicles({ ...filters, page, page_size: PAGE_SIZE })
      .then((data) => {
        if (!cancelled) {
          setResult(data);
          setStatus("ready");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filters, page]);

  function handleFilterChange(field) {
    return (event) => {
      setFilters((prev) => ({ ...prev, [field]: event.target.value }));
      setPage(1);
    };
  }

  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));

  return (
    <section className="catalogue">
      <header className="catalogue__intro">
        <p className="dossier-card__eyebrow">M-MOTORS · CATALOGUE</p>
        <h1 className="catalogue__title">Trouver un véhicule</h1>
        <p className="dossier-card__lead">À l'achat ou en location longue durée avec option d'achat.</p>
      </header>

      <form className="filter-bar" onSubmit={(e) => e.preventDefault()}>
        <div className="filter-bar__field">
          <label htmlFor="mode">Mode</label>
          <select id="mode" value={filters.mode} onChange={handleFilterChange("mode")}>
            <option value="">Achat ou location</option>
            <option value="sale">Achat</option>
            <option value="rental">Location longue durée</option>
          </select>
        </div>

        <div className="filter-bar__field">
          <label htmlFor="brand">Marque</label>
          <input id="brand" type="text" placeholder="Peugeot, Renault…" value={filters.brand} onChange={handleFilterChange("brand")} />
        </div>

        <div className="filter-bar__field">
          <label htmlFor="price_min">Prix min (€)</label>
          <input id="price_min" type="number" min="0" value={filters.price_min} onChange={handleFilterChange("price_min")} />
        </div>

        <div className="filter-bar__field">
          <label htmlFor="price_max">Prix max (€)</label>
          <input id="price_max" type="number" min="0" value={filters.price_max} onChange={handleFilterChange("price_max")} />
        </div>

        <div className="filter-bar__field">
          <label htmlFor="mileage_max">Km max</label>
          <input id="mileage_max" type="number" min="0" value={filters.mileage_max} onChange={handleFilterChange("mileage_max")} />
        </div>
      </form>

      {status === "loading" && <p className="catalogue__status">Recherche en cours…</p>}

      {status === "error" && (
        <p className="form__server-error" role="alert">
          {error}
        </p>
      )}

      {status === "ready" && result.items.length === 0 && (
        <p className="catalogue__status">Aucun véhicule ne correspond à ces critères. Essayez d'élargir votre recherche.</p>
      )}

      {status === "ready" && result.items.length > 0 && (
        <>
          <div className="vehicle-grid">
            {result.items.map((vehicle) => (
              <Link to={`/vehicules/${vehicle.id}`} key={vehicle.id} className="vehicle-card">
                <span className="vehicle-card__mode">{vehicle.mode === "rental" ? "Location LD" : "Achat"}</span>
                <h2 className="vehicle-card__title">
                  {vehicle.brand} {vehicle.model}
                </h2>
                <p className="vehicle-card__meta">
                  {vehicle.year} · {Number(vehicle.mileage_km).toLocaleString("fr-FR")} km · {vehicle.motorization}
                </p>
                <p className="vehicle-card__price">{formatPrice(vehicle)}</p>
              </Link>
            ))}
          </div>

          <nav className="pagination" aria-label="Pagination du catalogue">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              ← Précédent
            </button>
            <span>
              Page {page} / {totalPages} ({result.total} véhicule{result.total > 1 ? "s" : ""})
            </span>
            <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Suivant →
            </button>
          </nav>
        </>
      )}
    </section>
  );
}
