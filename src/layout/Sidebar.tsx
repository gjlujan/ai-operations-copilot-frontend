import { ROUTES } from "../app/router";
import { NavigationLink } from "./NavigationLink";

type SidebarProps = {
  currentPath: string;
};

export function Sidebar({ currentPath }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <p className="brand-kicker">AI Operations Copilot</p>
        <h1>Dashboard operativo</h1>
        <p className="card-helper">
          Demo de monitoreo, alertas, recursos y soporte operativo asistido.
        </p>
      </div>

      <nav className="sidebar-nav">
        {ROUTES.map((route) => (
          <NavigationLink
            key={route.path}
            href={route.path}
            label={route.label}
            active={currentPath === route.path}
          />
        ))}
      </nav>
    </aside>
  );
}
