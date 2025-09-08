import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { makePayment } from "../services/bookingService";
import { toast } from "sonner";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingDetails } = location.state || {};
  const [dragging, setDragging] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!bookingDetails) {
    return <div className="text-center mt-20">Loading booking details...</div>;
  }

  const handleDragStart = () => setDragging(true);

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragging(false);
    setLoading(true);

    const paymentData = {
      userId: bookingDetails.userId,
      bookingId: bookingDetails.id,
      totalCost: bookingDetails.totalCost,
    };

    try {
      const result = await makePayment(paymentData);

      if (result.success) {
        setPaid(true);
        toast.success("Flight booked successfully! ✈️"); // sonner toast
        setTimeout(() => {
          navigate("/"); // redirect to landing page
        }, 1500);
      } else {
        setError("Payment failed.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Payment failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h2 className="text-2xl font-bold mb-6">Complete Payment</h2>
      <p className="mb-4 text-gray-700">
        Booking ID: <strong>{bookingDetails.id}</strong> | Amount: <strong>${bookingDetails.totalCost}</strong>
      </p>

      {!paid ? (
        <div className="flex items-center gap-20">
          {/* Coin */}
          <div
            draggable
            onDragStart={handleDragStart}
            className={`w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center cursor-grab ${
              dragging ? "scale-110" : ""
            }`}
          >
            💰
          </div>

          {/* Wallet */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="w-32 h-32 bg-indigo-600 rounded-lg shadow-lg flex items-center justify-center text-white text-xl font-bold"
          >
            🏦 Wallet
          </div>
        </div>
      ) : (
        <div className="p-6 bg-green-100 border border-green-400 rounded-lg mt-6 text-center">
          <h3 className="text-green-700 font-bold text-xl mb-2">Payment Successful!</h3>
          <p>Your booking is confirmed. ✅</p>
        </div>
      )}

      {loading && <p className="mt-4 text-gray-600">Processing payment...</p>}
      {error && <p className="mt-4 text-red-600 font-semibold">{error}</p>}
    </div>
  );
};

export default PaymentPage;
