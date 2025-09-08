import React, { useState } from "react";
import axios from "axios";
import jwt_decode from "jwt-decode";
import { useAuth } from "../../context/AuthContext";

const LoginPageCard = ({ onSwitch }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("https://airline-api-gateway.onrender.com/api/v1/user/signin", {
        email,
        password,
      });
      if (res.data.success && res.data.data) {
        const jwtToken = res.data.data;
        const user = jwt_decode(jwtToken);
        login(user, jwtToken);
      } else {
        setError("Login failed: invalid response from server");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-xl overflow-hidden w-full">
      {/* Left Panel */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-b from-[#C0392B] to-orange-800/80 text-white p-8 flex-col justify-center items-center text-center">
        <h2 className="text-4xl font-extrabold mb-4">SkyConnect</h2>
        <p className="text-lg mb-6 max-w-md">
          ✈️ Where your journey begins at sunset — fly with confidence and style.
        </p>
        <ul className="space-y-2 text-sm text-gray-200">
          <li>✅ Sunset-inspired booking experience</li>
          <li>✅ Secure & hassle-free travel</li>
          <li>✅ Designed for explorers like you</li>
        </ul>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full md:w-1/2 p-8 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Sign In</h2>
        {error && <div className="mb-4 text-[#C0392B] text-center">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C0392B]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#C0392B] text-white font-semibold rounded-lg hover:bg-[#A93226] transition-colors"
          >
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Don&apos;t have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-[#C0392B] font-medium hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPageCard;
