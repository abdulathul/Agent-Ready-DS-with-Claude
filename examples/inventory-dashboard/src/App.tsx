import { useCallback, useEffect, useState } from "react";
import { ThemeProvider, Toaster, TooltipProvider, toast } from "@betterone/ui";
import { AppShell } from "./components/AppShell";
import { DashboardPage, type DashboardState } from "./DashboardPage";
import { fetchDashboard } from "./data/dashboard";

function useDashboard(): DashboardState {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<DashboardState>({ status: "loading" });
  const retry = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchDashboard({ signal: controller.signal })
      .then((data) => setState({ status: "ready", data }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ status: "error", retry });
      });
    return () => controller.abort();
  }, [attempt, retry]);

  return state;
}

export function App() {
  const state = useDashboard();
  return (
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <AppShell currentPath="/" breadcrumb={[{ label: "Inventory", href: "/" }, { label: "Dashboard" }]} unreadNotifications={3}>
          <DashboardPage
            state={state}
            onNewStockEntry={() => toast.info("New stock entry opens here")}
            onAddItem={() => toast.info("Add item opens here")}
            onExport={(items) => toast.success(`Exporting ${items.length} ${items.length === 1 ? "item" : "items"}`)}
            onItemAction={(action, item) => toast.info(`${action === "edit" ? "Edit" : action === "adjust" ? "Adjust stock" : "Delete"}: ${item.name}`)}
          />
        </AppShell>
      </TooltipProvider>
      <Toaster />
    </ThemeProvider>
  );
}
