import { useQueryClient } from "@tanstack/react-query";
import React, { useEffect } from "react";

export type StockContext = {
  stock: number;
};

const initialState: {
  stock: number;
  updateStock: (newStock: number) => void;
} = {
  stock: 0,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  updateStock: (_newStock: number) => {},
};

const StockContext = React.createContext(initialState);

const StockProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const queryClient = useQueryClient();
  const [stock, setStock] = React.useState(initialState.stock);

  useEffect(() => {
    queryClient.invalidateQueries({
      queryKey: ["stock"],
    });
  }, [queryClient, stock]);
  return (
    <StockContext.Provider value={{ stock, updateStock: setStock }}>
      {children}
    </StockContext.Provider>
  );
};

export { StockContext, StockProvider };
