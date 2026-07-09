import { useEffect, useState } from "react";
import { CostSummaryCard } from "../components/cards/CostSummaryCard";
import { IndicatorCard } from "../components/cards/IndicatorCard";
import { getIndicators } from "../services/indicatorsApi";
import type { Indicators } from "../types/indicators";

export function IndicatorsPage() {
  const [indicators, setIndicators] = useState<Indicators | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getIndicators()
      .then(setIndicators)
      .catch((caughtError) => {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "No se pudieron cargar los indicadores."
        );
      });
  }, []);

  if (error) {
    return <p className="page-error">{error}</p>;
  }

  if (!indicators) {
    return <p className="page-loading">Cargando indicadores...</p>;
  }

  return (
    <div className="page-grid">
      <div className="cards-grid">
        <IndicatorCard label="Alertas abiertas" value={indicators.open_alerts} />
        <IndicatorCard
          label="Alertas criticas"
          value={indicators.critical_alerts}
          tone="critical"
        />
        <IndicatorCard
          label="Recursos monitoreados"
          value={indicators.monitored_resources}
        />
        <IndicatorCard
          label="Recursos afectados"
          value={indicators.resources_with_alerts}
          tone="alert"
        />
        <IndicatorCard
          label="Porcentaje afectado"
          value={`${indicators.resources_with_alert_percentage}%`}
          tone="alert"
        />
      </div>

      <CostSummaryCard
        totalCostUsd={indicators.session_estimated_cost_usd}
        generatedRecommendations={indicators.generated_recommendations}
        lastQuery={indicators.last_copilot_query}
      />
    </div>
  );
}
