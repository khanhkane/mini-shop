import React, { useEffect, useState } from "react";

function Cart({ onBack }) {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    Promise.all(cart.map((id) => fetch(`https://fakestoreapi.com/products/${id}`).then((res) => res.json())))
      .then((items) => {
        setCartItems(items);
        setTotal(items.reduce((sum, p) => sum + p.price, 0));
      });
  }, []);

  return React.createElement(
    "div",
    null,
    React.createElement("button", { onClick: onBack }, "← Quay lại"),
    React.createElement("h2", null, "Giỏ hàng"),
    cartItems.map((p) =>
      React.createElement(
        "div",
        { key: p.id },
        React.createElement("img", { src: p.image, width: 80 }),
        React.createElement("span", null, `${p.title} - $${p.price}`)
      )
    ),
    React.createElement("h3", null, "Tổng tiền: $" + total.toFixed(2))
  );
}

export default Cart;
