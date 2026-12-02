import { ThemeProvider, Toaster, TooltipProvider } from "@betterone/ui";
import { HomePage } from "./HomePage";
import { CheckoutPage } from "./CheckoutPage";
import { CartProvider, useCart } from "./cart";
import { storeHomeData } from "./data/store";

const search = (q: string) => window.location.assign(`/search?q=${encodeURIComponent(q)}`);

/**
 * Picks the page from the URL. Links are plain `<a href>`s, so this works with any server that
 * returns index.html for every path (Vite does in dev). Swap in your router of choice later.
 */
function Routes() {
  const { count } = useCart();
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/checkout") return <CheckoutPage data={storeHomeData} onSearch={search} />;
  return <HomePage data={storeHomeData} cartCount={count} onSearch={search} />;
}

export function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <CartProvider>
          <Routes />
        </CartProvider>
      </TooltipProvider>
      <Toaster />
    </ThemeProvider>
  );
}
