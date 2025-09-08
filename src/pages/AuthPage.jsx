import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AnimatePresence, motion } from "framer-motion";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import BackgroundImage from "../assets/images/pexels-christine-renard-198055-615060.jpg";
import LoginPageCard from "../components/auth/LoginPageCard";
import SignupPageCard from "../components/auth/SignupPageCard";

const AuthPage = () => {
  const { token, loading } = useAuth(); // include loading state
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(true);

  // Redirect if user is already logged in
  useEffect(() => {
    if (!loading && token) {
      const redirectTo = location.state?.from?.pathname || "/";
      navigate(redirectTo, { replace: true });
    }
  }, [token, loading, navigate, location.state]);

  // Show a loading state while checking token
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main
        className="flex flex-1 justify-center items-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Animate whole card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isLogin ? "login" : "signup"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative z-10 w-full max-w-4xl"
          >
            {isLogin ? (
              <LoginPageCard onSwitch={() => setIsLogin(false)} />
            ) : (
              <SignupPageCard onSwitch={() => setIsLogin(true)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
