import { useActionState, useOptimistic, useState } from "react";
import { useGetCart, useUpdateCart } from "../../api/cart.api";
import "./Cart.page.css";
import { toast } from "sonner";

// Sample product data
const product = {
  id: 1,
  name: "Premium Wireless Headphones",
  price: 299.99,
  image:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
  description:
    "Experience crystal-clear audio with our premium wireless headphones.",
};

const CartPage = () => {
  const {
    data,
    isPending: isCartLoading,
    isFetching: isCartFetching,
  } = useGetCart();
  const [optimisticData, setOptimisticData] = useOptimistic(data ?? 0);
  const { mutateAsync, isPending } = useUpdateCart();

  const [message, addToCartAction, isActionPending] = useActionState(
    async () => {
      let message = "";
      // if the function is consume inside action then startTransition behavior still applies
      // I believe like if we use startTransition approach on each event handler function then INP lighthouse score might be increase
      try {
        const newQuantity = (data ?? 0) + 1;
        await mutateAsync(newQuantity, {
          onError: (error) => {
            message = (error as Error).message || "Failed to add item to cart.";
          },
          onSuccess: () => {
            message = "";
            toast.success(`Added ${newQuantity} item(s) to cart.`);
          },
        });
        return message;
      } catch (error: unknown) {
        if (error instanceof Error) {
          message = error.message || "Failed to add item to cart.";
        }
        console.error(error);
      }
      return message;
    },
    ""
  );

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        {isPending && <p className="col-span-2">Fetching cart data ...</p>}
      </div>
      <div className="cart-container">
        {/* Left Side: Product Image and Description Accordion */}
        <div className="cart-left">
          <div className="product-image-container">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
          </div>

          <div className="product-accordions">
            {/* Description Accordion */}
            <div className="accordion-item">
              <button
                className={`accordion-header ${
                  openAccordion === "description" ? "active" : ""
                }`}
                onClick={() => toggleAccordion("description")}
              >
                <span>Description</span>
                <span className="accordion-icon">
                  {openAccordion === "description" ? "−" : "+"}
                </span>
              </button>
              {openAccordion === "description" && (
                <div className="accordion-content">
                  <p>{product.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Price Details and Add to Cart */}
        <div className="cart-right">
          <div className="price-card">
            <h2 className="product-name">{product.name}</h2>
            <p>Quantity: {optimisticData}</p>
            <form
              action={() => {
                setOptimisticData((data ?? 0) + 1);
                addToCartAction();
              }}
            >
              <button className="add-to-cart-btn">Add to Cart</button>
              {isActionPending && <p>Updating cart...</p>}
              {message && <p className="error">{message}</p>}
            </form>
          </div>
          {(isCartLoading || isCartFetching) && (
            <p>Fetching new cart data...</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default CartPage;
