import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const adminUser = {
    email: "amin@gmail.com",
    password: "amin123",
  };

  const submit = (e) => {
    e.preventDefault();
    if (email === adminUser.email && password === adminUser.password) {
      handleLogin();
      navigate("/admin");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Sign In</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignIn;
