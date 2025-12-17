import { useQueryClient } from "@tanstack/react-query";
import React, { useEffect } from "react";

export type CartContext = {
  quantity: number;
};

const initialState: {
  quantity: number;
  updateQuantity: (newQuantity: number) => void;
} = {
  quantity: 0,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  updateQuantity: (_newQuantity: number) => {},
};

const CartContext = React.createContext(initialState);

const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = React.useState(initialState.quantity);

  useEffect(() => {
    (async () => {
      await queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    })();
  }, [queryClient, quantity]);

  return (
    <CartContext.Provider value={{ quantity, updateQuantity: setQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
