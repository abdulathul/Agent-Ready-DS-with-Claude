import { Alert, Button, Card, Skeleton } from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import type { DashboardData } from "./data/dashboard";
import { KpiCard, KpiCardSkeleton } from "./components/KpiCard";
import { OrdersThisWeekCard, SalesByCategoryCard } from "./components/ChartCards";
import { StockTableCard, type StockTableCardProps } from "./components/StockTableCard";

export type DashboardState = { status: "loading" } | { status: "error"; retry: () => void } | { status: "ready"; data: DashboardData };

export interface DashboardPageProps extends Pick<StockTableCardProps, "onAddItem" | "onExport" | "onItemAction" | "itemHref"> {
  state: DashboardState;
  onNewStockEntry?: () => void;
  /** Link for "Review low stock items". */
  lowStockHref?: string;
}

/**
 * Inventory dashboard (Figma: Inventory / Dashboard, node 29:3363): low-stock alert, KPI row,
 * sales and orders charts, and the items table. Data comes in through `state`; actions go out
 * through callbacks, so the page works with any data layer and router.
 */
export function DashboardPage({ state, onNewStockEntry, lowStockHref = "/items?status=low-stock", ...tableActions }: DashboardPageProps) {
  const data = state.status === "ready" ? state.data : null;

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-5 p-4 lg:p-6" aria-busy={state.status === "loading"}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="type-heading-h2 text-foreground">Dashboard</h1>
          <p className="type-body-default text-muted-foreground">Stock levels and movements across all warehouses.</p>
        </div>
        <Button leadingIcon={<Icon name="plus" />} onClick={onNewStockEntry} className="self-start sm:self-auto">
          New stock entry
        </Button>
      </div>

      {state.status === "error" ? (
        <Alert variant="destructive" title="The dashboard could not be loaded" description="Check your connection and try again.">
          <Button variant="outline" size="sm" className="mt-2 self-start" onClick={state.retry}>
            Try again
          </Button>
        </Alert>
      ) : null}

      {data && data.lowStockCount > 0 ? (
        <Alert
          variant="warning"
          title={`${data.lowStockCount} ${data.lowStockCount === 1 ? "item is" : "items are"} below reorder level`}
          description={
            <>
              <a href={lowStockHref} className="underline underline-offset-2">
                Review low stock items
              </a>{" "}
              and create purchase requests.
            </>
          }
        />
      ) : null}

      <section aria-labelledby="overview-heading" className="flex flex-col gap-5">
        <h2 id="overview-heading" className="sr-only">
          Overview
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data ? data.kpis.map((kpi) => <KpiCard key={kpi.id} kpi={kpi} />) : [0, 1, 2, 3].map((i) => <KpiCardSkeleton key={i} />)}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {data ? (
            <>
              <SalesByCategoryCard title="Sales by category" description="Last 7 days" data={data.salesByCategory} />
              <OrdersThisWeekCard title="Orders this week" description="Online store" data={data.ordersThisWeek} />
            </>
          ) : (
            [0, 1].map((i) => (
              <Card key={i} className="gap-3 p-5 shadow-none" aria-hidden="true">
                <Skeleton shape="line-short" className="h-6" />
                <Skeleton shape="rectangle" className="h-40" />
              </Card>
            ))
          )}
        </div>

        {data ? (
          <StockTableCard items={data.items} {...tableActions} />
        ) : (
          <Card className="gap-4 p-5" aria-hidden="true">
            <Skeleton shape="line-short" className="h-6" />
            <Skeleton shape="line" className="h-control-md" />
            <Skeleton shape="rectangle" className="h-64" />
          </Card>
        )}
      </section>
    </div>
  );
}
