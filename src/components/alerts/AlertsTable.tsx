import type { AlertItem } from "../../types/alerts";
import { AlertSeverityBadge } from "./AlertSeverityBadge";
import { AlertStatusBadge } from "./AlertStatusBadge";

type AlertsTableProps = {
  alerts: AlertItem[];
};

export function AlertsTable({ alerts }: AlertsTableProps) {
  return (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            <th>Severidad</th>
            <th>Recurso</th>
            <th>Tipo</th>
            <th>Descripcion</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Accion recomendada</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id}>
              <td>
                <AlertSeverityBadge severity={alert.severity} />
              </td>
              <td>
                <strong>{alert.resource_name}</strong>
                <div className="muted">{alert.resource_code}</div>
              </td>
              <td>{alert.alert_type}</td>
              <td>{alert.description}</td>
              <td>
                <AlertStatusBadge status={alert.status} />
              </td>
              <td>{new Date(alert.created_at).toLocaleString()}</td>
              <td>{alert.recommended_action ?? "No disponible"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
