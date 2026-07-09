import type { ChatUsage } from "../../types/chat";

type UsageDetailsProps = {
  usage: ChatUsage | null | undefined;
  model: string | null | undefined;
  usedModel: boolean | undefined;
};

export function UsageDetails({
  usage,
  model,
  usedModel,
}: UsageDetailsProps) {
  if (!usedModel || !usage) {
    return (
      <div className="usage-panel">
        <p className="usage-title">Resolucion determinista</p>
        <p className="card-helper">La respuesta se resolvio sin usar modelo.</p>
      </div>
    );
  }

  return (
    <div className="usage-panel">
      <p className="usage-title">Consumo de IA</p>
      <p className="card-helper">Modelo: {model}</p>
      <div className="usage-grid">
        <span>Input tokens: {usage.input_tokens}</span>
        <span>Output tokens: {usage.output_tokens}</span>
        <span>Total tokens: {usage.total_tokens}</span>
        <span>Costo estimado: ${usage.estimated_cost_usd.toFixed(7)}</span>
      </div>
    </div>
  );
}
