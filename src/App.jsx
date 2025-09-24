import { useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import ProductsData from "./ProductsData";
import ProdsContext from "./Contexts/ProdsContext";
import Toast from "./Components/Toast/Toast";
import Products from "./Components/GridProducts/Products";
import Cart from "./Components/Cart/Cart";


function App() {
  const [products, setProducts] = useState(ProductsData);
  const [cart, setCart] = useState([]);
  const [isShowToast, setIsShowToast] = useState(false);
  const [isShowCart, setIsShowCart] = useState(false);

  return (
    <>
      <ProdsContext.Provider
        value={{
          products,
          cart,
          isShowToast,
          isShowCart,
          setCart,
          setIsShowToast,
          setIsShowCart,
        }}
      >
        <Navbar />
        <Toast />
        <Products />
        {isShowCart && <Cart />}

      </ProdsContext.Provider>
    </>
  );
}

export default App;
