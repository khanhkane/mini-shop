import React, { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e) {
    e.preventDefault();
    if (email === "user@gmail.com" && password === "password123") {
      onLogin({ email });
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  }

  return React.createElement(
    "form",
    { onSubmit: submit },
    React.createElement("h2", null, "Đăng nhập"),
    React.createElement("input", {
      type: "email",
      value: email,
      placeholder: "Email",
      onChange: (e) => setEmail(e.target.value),
    }),
    React.createElement("br"),
    React.createElement("input", {
      type: "password",
      value: password,
      placeholder: "Password",
      onChange: (e) => setPassword(e.target.value),
    }),
    React.createElement("br"),
    React.createElement("button", { type: "submit" }, "Login")
  );
}

export default Login;
