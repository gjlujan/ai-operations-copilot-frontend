import type { OperationalSummary } from "../../types/indicators";

type OperationalSummaryCardProps = {
  summary: OperationalSummary;
};

export function OperationalSummaryCard({
  summary,
}: OperationalSummaryCardProps) {
  return (
    <article className="card summary-card">
      <div className="summary-card-header">
        <div>
          <p className="eyebrow">Resumen operativo</p>
          <h2>Estado general del sistema</h2>
        </div>
        <span className={`status-pill status-${summary.system_status}`}>
          {summary.system_status.replaceAll("_", " ")}
        </span>
      </div>

      <div className="summary-grid">
        <div>
          <p className="card-label">Alertas abiertas</p>
          <p className="card-value">{summary.open_alerts}</p>
        </div>
        <div>
          <p className="card-label">Alertas criticas</p>
          <p className="card-value">{summary.critical_alerts}</p>
        </div>
        <div>
          <p className="card-label">Recursos monitoreados</p>
          <p className="card-value">{summary.monitored_resources}</p>
        </div>
        <div>
          <p className="card-label">Recursos con alerta</p>
          <p className="card-value">{summary.resources_with_alerts}</p>
        </div>
      </div>

      <p className="card-helper">
        Ultima actualizacion: {new Date(summary.last_updated).toLocaleString()}
      </p>
    </article>
  );
}
