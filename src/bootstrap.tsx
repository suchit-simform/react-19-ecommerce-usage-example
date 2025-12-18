import React from "react";
import { StockProvider } from "./store/stock.store";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./configs/query-clients";
import { CartProvider } from "./store/cart.store";
import { Toaster } from "sonner";

const Bootstrap = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <StockProvider>
        <CartProvider>
          {children}
          <Toaster richColors position="bottom-left" />
        </CartProvider>
      </StockProvider>
    </QueryClientProvider>
  );
};

export default Bootstrap;
