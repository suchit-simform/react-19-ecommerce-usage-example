import { useContext } from "react";
import "./Header.css";
import { CartContext } from "../../store/cart.store";

const Header = () => {
  const { quantity } = useContext(CartContext);
  return (
    <header className="header">
      <h3>Total: {quantity}</h3>
    </header>
  );
};

export default Header;
