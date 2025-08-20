import React, { useEffect, useState } from "react";

function ProductDetail({ id, onBack }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product.id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng!");
  }

  if (!product) return React.createElement("p", null, "Đang tải...");

  return React.createElement(
    "div",
    null,
    React.createElement("button", { onClick: onBack }, "← Quay lại"),
    React.createElement("h3", null, product.title),
    React.createElement("img", { src: product.image, width: 150 }),
    React.createElement("p", null, product.description),
    React.createElement("p", null, "Giá: $" + product.price),
    React.createElement("button", { onClick: addToCart }, "Thêm vào giỏ hàng")
  );
}

export default ProductDetail;
