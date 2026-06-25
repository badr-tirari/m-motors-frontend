import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getVehicle } from "../api/vehicleApi";
import "./VehicleDetailPage.css";

export default function VehicleDetailPage() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    getVehicle(id)
      .then((data) => {
        if (!cancelled) {
          setVehicle(data);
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
  }, [id]);

  if (status === "loading") {
    return <p className="catalogue__status">Chargement de la fiche…</p>;
  }

  if (status === "error") {
    return (
      <div className="vehicle-detail">
        <p className="form__server-error" role="alert">
          {error}
        </p>
        <Link to="/">← Retour au catalogue</Link>
      </div>
    );
  }

  const isRental = vehicle.mode === "rental";
  const includedServices = vehicle.rental_included_services
    ? vehicle.rental_included_services.split(",").map((s) => s.trim())
    : [];

  return (
    <article className="vehicle-detail">
      <Link to="/" className="vehicle-detail__back">
        ← Retour au catalogue
      </Link>

      <span className="vehicle-card__mode">{isRental ? "Location longue durée" : "Achat"}</span>
      <h1 className="catalogue__title vehicle-detail__title">
        {vehicle.brand} {vehicle.model}
      </h1>

      <dl className="vehicle-detail__specs">
        <dt>Année</dt>
        <dd>{vehicle.year}</dd>
        <dt>Kilométrage</dt>
        <dd>{Number(vehicle.mileage_km).toLocaleString("fr-FR")} km</dd>
        <dt>Motorisation</dt>
        <dd>{vehicle.motorization}</dd>
        <dt>{isRental ? "Mensualité" : "Prix"}</dt>
        <dd className="vehicle-detail__price">
          {isRental
            ? `${Number(vehicle.monthly_price_eur).toLocaleString("fr-FR")} € / mois`
            : `${Number(vehicle.price_eur).toLocaleString("fr-FR")} €`}
        </dd>
      </dl>

      {isRental && includedServices.length > 0 && (
        <div className="vehicle-detail__included">
          <h2>Inclus dans l'abonnement</h2>
          <ul>
            {includedServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      )}

      <button type="button" className="btn-primary vehicle-detail__cta">
        Déposer un dossier {isRental ? "de location" : "d'achat"}
      </button>
      <p className="vehicle-detail__hint">Dépôt de dossier disponible à partir de la prochaine story (US-05).</p>
    </article>
  );
}
