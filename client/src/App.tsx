import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/hooks/useCart";
import { CountdownProvider } from "@/contexts/CountdownContext";
import { ScrollProvider } from "@/contexts/ScrollContext";
import NotFound from "@/pages/not-found";
import Layout from "@/components/Layout";
import Home from "@/pages/home";
import Shop from "@/pages/shop";
import ProductPage from "@/pages/product";
import Checkout from "@/pages/checkout";
import EpaycoCheckout from "@/pages/epayco-checkout";
import About from "@/pages/about";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/shop" component={Shop} />
        <Route path="/shop/:category" component={Shop} />
        <Route path="/product/:slug" component={ProductPage} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/epayco-checkout" component={EpaycoCheckout} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CountdownProvider>
        <ScrollProvider>
          <CartProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </CartProvider>
        </ScrollProvider>
      </CountdownProvider>
    </QueryClientProvider>
  );
}

export default App;
