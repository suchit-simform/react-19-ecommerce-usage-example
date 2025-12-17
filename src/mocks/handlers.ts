import { http, HttpResponse } from "msw";

const product = {
  id: "1",
  quantity: 1,
};
export const handlers = [
  http.get("https://api.example.com/cart", () => {
    return HttpResponse.json({
      productId: product.id,
      quantity: product.quantity,
    });
  }),

  http.patch("https://api.example.com/cart", () => {
    return HttpResponse.json({
      productId: product.id,
      quantity: product.quantity + 1,
    });
  }),
];
