import { useState } from "react";
import { toast } from "sonner";
import { useGetCart, useUpdateCart } from "../../api/cart.api";
import "./Cart.page.css";
import { useFormStatus } from "react-dom";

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

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  const addToCartAction = async () => {
    // if the function is consume inside action then startTransition behavior still applies
    // I believe like if we use startTransition approach on each event handler function then INP lighthouse score might be increase
    try {
      const newQuantity = (data ?? 0) + 1;
      await mutateAsync(newQuantity);
      toast.success(`Added ${newQuantity} item(s) to cart!`);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (_error) {
      console.error(error);
    }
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
            {isPending && <p className="col-span-2">Fetching cart data ...</p>}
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
            <form action={addToCartAction}>
              <button
                className="add-to-cart-btn"
                // disabled={isPending || isCartFetching}
              >
                Add to Cart
              </button>
              <Pending>
                <p>Updating cart...</p>
              </Pending>
              {error && (
                <p className="error">
                  {error.message ??
                    "Something went wrong while adding into cart"}
                </p>
              )}
            </form>
            {/* {(isPending || isPendingTransition) && <p>Updating cart...</p>} */}
          </div>
          {(isCartLoading || isCartFetching) && (
            <p>Fetching new cart data...</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Pending = ({ children }: { children: React.ReactNode }) => {
  const { pending } = useFormStatus();
  return pending && children;
};

export default CartPage;
