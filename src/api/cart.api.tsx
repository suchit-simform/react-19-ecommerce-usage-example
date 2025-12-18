import { useMutation, useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { queryClient } from "../configs/query-clients";
import { CartContext } from "../store/cart.store";
import { StockContext } from "../store/stock.store";

export const useGetCart = () => {
  const cart = useContext(CartContext);
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // throw new Error("Failed to fetch cart data");
      return cart.quantity;
    },
    throwOnError: false,
  });
};

export const useUpdateCart = () => {
  const { quantity, updateQuantity } = useContext(CartContext);
  const { stock, updateStock } = useContext(StockContext);
  return useMutation({
    mutationFn: async (newQuantity: number) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (newQuantity < 0) {
        throw new Error("Invalid cart quantity");
      } else if (newQuantity - quantity > stock) {
        throw new Error("Out of stock");
      } else {
        updateQuantity(newQuantity);
        updateStock(stock - (newQuantity - quantity));
      }
    },
    onSuccess: async () => {
      // Invalidate and refetch
      await queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    throwOnError: false,
  });
};
