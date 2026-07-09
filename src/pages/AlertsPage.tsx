import { useEffect, useState } from "react";
import { AlertsTable } from "../components/alerts/AlertsTable";
import { getOpenAlerts } from "../services/alertsApi";
import type { AlertItem } from "../types/alerts";

export function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOpenAlerts()
      .then(setAlerts)
      .catch((caughtError) => {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "No se pudieron cargar las alertas."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (error) {
    return <p className="page-error">{error}</p>;
  }

  if (loading) {
    return <p className="page-loading">Cargando alertas...</p>;
  }

  return <AlertsTable alerts={alerts} />;
}
