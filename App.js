import React, { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [productId, setProductId] = useState(null);

  function handleLogin(userData) {
    setUser(userData);
    setPage("home");
  }

  function viewProduct(id) {
    setProductId(id);
    setPage("product");
  }

  return React.createElement(
    "div",
    null,
    page === "login" && React.createElement(Login, { onLogin: handleLogin }),
    page === "home" &&
      React.createElement(Home, { onViewDetail: viewProduct, onCart: () => setPage("cart") }),
    page === "product" &&
      React.createElement(ProductDetail, { id: productId, onBack: () => setPage("home") }),
    page === "cart" && React.createElement(Cart, { onBack: () => setPage("home") })
  );
}

export default App;
