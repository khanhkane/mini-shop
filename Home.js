import React, { useEffect, useState } from "react";

function Home({ onViewDetail, onCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return React.createElement(
    "div",
    null,
    React.createElement("h2", null, "Danh sách sản phẩm"),
    React.createElement(
      "button",
      { onClick: onCart },
      "Xem giỏ hàng"
    ),
    products.map((p) =>
      React.createElement(
        "div",
        { key: p.id, style: { border: "1px solid gray", margin: "8px", padding: "8px" } },
        React.createElement("img", { src: p.image, width: 100 }),
        React.createElement("h4", null, p.title),
        React.createElement("p", null, "Giá: $" + p.price),
        React.createElement("button", { onClick: () => onViewDetail(p.id) }, "Xem chi tiết")
      )
    )
  );
}

export default Home;
