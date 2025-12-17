import { useContext } from "react";
import { CartContext } from "../../store/cart.store";
import { StockContext } from "../../store/stock.store";
import "./Toolbox.css";

const Toolbox = () => {
  const { quantity, updateQuantity } = useContext(CartContext);
  const { stock, updateStock } = useContext(StockContext);

  return (
    <div className="toolbox-container">
      <div>
        <p>Cart:</p>
        <p>
          <button
            onClick={() => updateQuantity(quantity - 1)}
            disabled={quantity === 0}
          >
            -
          </button>
          {quantity} items
          <button onClick={() => updateQuantity(quantity + 1)}>+</button>
        </p>
      </div>
      <div>
        <p>Stock:</p>
        <p>
          <button onClick={() => updateStock(stock - 1)} disabled={stock === 0}>
            -
          </button>
          {stock}
          items
          <button onClick={() => updateStock(stock + 1)}>+</button>
        </p>
      </div>
      <div
        className="actions"
        onClick={() => {
          updateQuantity(0);
          updateStock(10);
        }}
      >
        <button>Reset</button>
      </div>
    </div>
  );
};

export default Toolbox;
