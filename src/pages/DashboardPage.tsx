import { useEffect, useState } from "react";
import { OperationalSummaryCard } from "../components/cards/OperationalSummaryCard";
import { IndicatorCard } from "../components/cards/IndicatorCard";
import { getOperationalSummary } from "../services/indicatorsApi";
import type { OperationalSummary } from "../types/indicators";
import { navigateTo } from "../app/router";

export function DashboardPage() {
  const [summary, setSummary] = useState<OperationalSummary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getOperationalSummary()
      .then(setSummary)
      .catch((caughtError) => {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "No se pudo cargar el dashboard."
        );
      });
  }, []);

  if (error) {
    return <p className="page-error">{error}</p>;
  }

  if (!summary) {
    return <p className="page-loading">Cargando dashboard...</p>;
  }

  return (
    <div className="page-grid">
      <OperationalSummaryCard summary={summary} />

      <div className="cards-grid">
        <IndicatorCard
          label="Alertas abiertas"
          value={summary.open_alerts}
          tone="alert"
        />
        <IndicatorCard
          label="Alertas criticas"
          value={summary.critical_alerts}
          tone="critical"
        />
        <IndicatorCard
          label="Recursos monitoreados"
          value={summary.monitored_resources}
        />
        <IndicatorCard
          label="Recursos afectados"
          value={summary.resources_with_alerts}
          tone="alert"
        />
      </div>

      <section className="card quick-actions-card">
        <div className="summary-card-header">
          <div>
            <p className="eyebrow">Accesos rapidos</p>
            <h2>Explorar la operacion</h2>
          </div>
        </div>
        <div className="quick-actions-grid">
          <button className="secondary-button" onClick={() => navigateTo("/chat")}>
            Chat operativo
          </button>
          <button className="secondary-button" onClick={() => navigateTo("/alerts")}>
            Ver alertas
          </button>
          <button className="secondary-button" onClick={() => navigateTo("/resources")}>
            Ver recursos
          </button>
          <button className="secondary-button" onClick={() => navigateTo("/indicators")}>
            Ver indicadores
          </button>
        </div>
      </section>
    </div>
  );
}
