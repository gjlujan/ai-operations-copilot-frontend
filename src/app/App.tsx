import "../App.css";
import { AppLayout } from "../layout/AppLayout";
import { useCurrentRoute } from "./router";

function App() {
  const route = useCurrentRoute();
  const RouteComponent = route.component;

  return (
    <AppLayout
      currentPath={route.path}
      title={route.title}
      description={route.description}
    >
      <RouteComponent />
    </AppLayout>
  );
}

export default App;
