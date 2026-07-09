import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import { AlertsPage } from "../pages/AlertsPage";
import { ChatPage } from "../pages/ChatPage";
import { DashboardPage } from "../pages/DashboardPage";
import { IndicatorsPage } from "../pages/IndicatorsPage";
import { ResourcesPage } from "../pages/ResourcesPage";

export type RouteDefinition = {
  path: string;
  label: string;
  title: string;
  description: string;
  component: ComponentType;
};

export const ROUTES: RouteDefinition[] = [
  {
    path: "/",
    label: "Dashboard",
    title: "Dashboard",
    description: "Vista ejecutiva del estado operativo general.",
    component: DashboardPage,
  },
  {
    path: "/chat",
    label: "Chat",
    title: "Chat operativo",
    description: "Consulta la situacion operativa en lenguaje natural.",
    component: ChatPage,
  },
  {
    path: "/alerts",
    label: "Alertas",
    title: "Alertas abiertas",
    description: "Listado operativo de alertas activas y acciones sugeridas.",
    component: AlertsPage,
  },
  {
    path: "/resources",
    label: "Recursos",
    title: "Recursos monitoreados",
    description: "Estado operativo y severidad asociada por recurso.",
    component: ResourcesPage,
  },
  {
    path: "/indicators",
    label: "Indicadores",
    title: "Indicadores",
    description: "Metricas simples del MVP y costo de uso de IA en sesion.",
    component: IndicatorsPage,
  },
];

function getCurrentPath() {
  return window.location.pathname || "/";
}

export function navigateTo(path: string) {
  if (window.location.pathname === path) {
    return;
  }

  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function useCurrentRoute() {
  const [pathname, setPathname] = useState(getCurrentPath());

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(getCurrentPath());
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  return ROUTES.find((route) => route.path === pathname) ?? ROUTES[0];
}
