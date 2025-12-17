import Bootstrap from "./bootstrap";
import CartPage from "./components/cart/Cart.page";
import Header from "./components/header/Header";
import Toolbox from "./components/toolbox/Toolbox";

function App() {
  return (
    <Bootstrap>
      <section>
        <Header />
        <CartPage />
      </section>
      <Toolbox />
    </Bootstrap>
  );
}

export default App;
