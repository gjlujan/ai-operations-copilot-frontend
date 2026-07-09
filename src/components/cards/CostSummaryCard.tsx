type CostSummaryCardProps = {
  totalCostUsd: number;
  generatedRecommendations: number;
  lastQuery: string | null;
};

export function CostSummaryCard({
  totalCostUsd,
  generatedRecommendations,
  lastQuery,
}: CostSummaryCardProps) {
  return (
    <article className="card cost-card">
      <p className="eyebrow">Costo y actividad</p>
      <h2>Sesion actual</h2>
      <div className="stack-gap">
        <div>
          <p className="card-label">Costo estimado acumulado</p>
          <p className="card-value">${totalCostUsd.toFixed(7)}</p>
        </div>
        <div>
          <p className="card-label">Recomendaciones generadas</p>
          <p className="card-value">{generatedRecommendations}</p>
        </div>
        <div>
          <p className="card-label">Ultima consulta</p>
          <p className="card-helper">{lastQuery ?? "No disponible"}</p>
        </div>
      </div>
    </article>
  );
}
