import React, { useState } from "react";
import axios from "axios";
import { API_AUTH_URL } from "../../services/apiConfig";

const SignupPageCard = ({ onSwitch }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(
        `${API_AUTH_URL}/user/signup`,
        {
          email,
          password,
          name,
        },
        { timeout: 10000 }
      );
      // Treat any 2xx as success
      if (res?.status >= 200 && res?.status < 300) {
        onSwitch();
      } else {
        const raw = typeof res?.data === 'string' ? res.data : JSON.stringify(res?.data);
        setError(`Signup failed: unexpected response ${raw}`);
      }
    } catch (err) {
      const serverMessage = err?.response?.data?.message || err?.response?.data?.error || err?.message;
      setError(serverMessage || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-xl overflow-hidden w-full">
      {/* Left Panel - Consistent with Login */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-b from-[#C0392B] to-orange-800/80 text-white p-8 flex-col justify-center items-center text-center">
        <h2 className="text-4xl font-extrabold mb-4">Join SkyConnect</h2>
        <p className="text-lg mb-6 max-w-md">
          🌍 Start your journey with us — create your account and unlock new travel experiences.
        </p>
        <ul className="space-y-2 text-sm text-gray-200">
          <li>✅ Quick & easy signup</li>
          <li>✅ Access exclusive flight deals</li>
          <li>✅ Stay connected with your trips</li>
        </ul>
      </div>

      {/* Right Panel - Signup Form */}
      <div className="w-full md:w-1/2 p-8 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
        {error && <div className="mb-4 text-[#C0392B] text-center">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C0392B]"
            required
          />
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
            disabled={loading}
            className={`w-full py-3 text-white font-semibold rounded-lg transition-colors ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#C0392B] hover:bg-[#A93226]"}`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-[#C0392B] font-medium hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupPageCard;
