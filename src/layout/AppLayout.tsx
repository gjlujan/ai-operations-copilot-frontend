import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

type AppLayoutProps = {
  currentPath: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function AppLayout({
  currentPath,
  title,
  description,
  children,
}: AppLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar currentPath={currentPath} />
      <div className="app-main">
        <Topbar title={title} description={description} />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
