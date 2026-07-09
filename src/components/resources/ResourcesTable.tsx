import type { ResourceItem } from "../../types/resources";
import { AlertSeverityBadge } from "../alerts/AlertSeverityBadge";
import { ResourceStatusBadge } from "./ResourceStatusBadge";

type ResourcesTableProps = {
  resources: ResourceItem[];
};

export function ResourcesTable({ resources }: ResourcesTableProps) {
  return (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            <th>Codigo</th>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Estado</th>
            <th>Alerta abierta</th>
            <th>Max severidad</th>
            <th>Ultimo estado conocido</th>
          </tr>
        </thead>
        <tbody>
          {resources.map((resource) => (
            <tr key={resource.id}>
              <td>{resource.code}</td>
              <td>{resource.name}</td>
              <td>{resource.type}</td>
              <td>
                <ResourceStatusBadge status={resource.status} />
              </td>
              <td>{resource.has_open_alert ? "Si" : "No"}</td>
              <td>
                {resource.max_alert_severity ? (
                  <AlertSeverityBadge severity={resource.max_alert_severity} />
                ) : (
                  "Sin alertas"
                )}
              </td>
              <td>{resource.last_measurement ?? "No disponible"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
