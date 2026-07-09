import { useEffect, useState } from "react";
import { ResourcesTable } from "../components/resources/ResourcesTable";
import { getResources } from "../services/resourcesApi";
import type { ResourceItem } from "../types/resources";

export function ResourcesPage() {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResources()
      .then(setResources)
      .catch((caughtError) => {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "No se pudieron cargar los recursos."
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
    return <p className="page-loading">Cargando recursos...</p>;
  }

  return <ResourcesTable resources={resources} />;
}
