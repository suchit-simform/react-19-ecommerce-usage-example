import { useState, useTransition } from "react";
import { toast } from "sonner";
import { useGetCart, useUpdateCart } from "../../api/cart.api";
import "./Cart.page.css";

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
  const { mutateAsync, error, isPending } = useUpdateCart();
  const [isPendingTransition, startTransition] = useTransition();

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  const handleAddToCart = (event: React.FormEvent<HTMLFormElement>) => {
    startTransition(async () => {
      // I believe like if we use startTransition approach on each event handler function then INP lighthouse score might be increase
      try {
        event.preventDefault();
        const newQuantity = (data ?? 0) + 1;
        await mutateAsync(newQuantity);
        toast.success(`Added ${newQuantity} item(s) to cart!`);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (_error) {
        console.error(error);
      }
    });
  };

  return (
    <div className="cart-page">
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
            <form onSubmit={handleAddToCart}>
              <button
                className="add-to-cart-btn"
                // disabled={isPending || isCartFetching}
              >
                Add to Cart
              </button>
              {error && (
                <p className="error">
                  {error.message ??
                    "Something went wrong while adding into cart"}
                </p>
              )}
            </form>
            {(isPending || isPendingTransition) && <p>Updating cart...</p>}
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
