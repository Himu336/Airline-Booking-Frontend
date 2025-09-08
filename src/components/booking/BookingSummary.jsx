import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plane, User, Calendar } from "lucide-react";
import { createBooking } from "../../services/bookingService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const BookingSummary = ({ bookingRequest, onCancel }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Fetch booking
  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingRequest) return;

      try {
        setLoading(true);
        setError(null);

        const derivedUserId = user?.id || user?.userId || user?.sub || bookingRequest.userId || "1";
        const seatsNumber = parseInt(bookingRequest.noOfSeats, 10);
        const payload = {
          flightId: bookingRequest.flightId,
          userId: derivedUserId,
          noOfSeats: Number.isNaN(seatsNumber) ? 1 : seatsNumber,
          recepientEmail: user?.email || bookingRequest.email,
        };

        const response = await createBooking(payload);
        setBookingDetails(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingRequest]);

  // Countdown timer
  useEffect(() => {
    if (!bookingDetails) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleCancelBooking();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [bookingDetails]);

  const handleCancelBooking = () => {
    setShowCancelModal(true);
  };

  const closeModal = () => {
    setShowCancelModal(false);
    if (onCancel) onCancel();
  };

  const proceedToPayment = () => {
    if (timeLeft <= 0) return;
    navigate("/payment", { state: { bookingDetails } });
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-full text-gray-500 text-lg">
        Loading booking details...
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center h-full text-red-500 text-lg">
        {error}
      </div>
    );

  const baseFare = 3000 * parseInt(bookingDetails.noOfSeats);
  const taxes = 500 * parseInt(bookingDetails.noOfSeats);
  const totalCost = bookingDetails.totalCost;

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-200 flex flex-col justify-between relative"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Plane className="w-6 h-6 text-indigo-600" />
            Booking Summary
          </h2>
          <div className="text-red-600 font-bold">
            Time Left: {minutes}:{seconds}
          </div>
        </div>

        <div className={`flex items-center justify-between bg-yellow-100 px-4 py-2 rounded-lg mb-6`}>
          <span className="font-medium text-gray-700">Status</span>
          <span className="font-bold text-yellow-700">{bookingDetails.status}</span>
        </div>

        {/* Passenger Details */}
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-700">Passenger Details</h3>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-500" />
              <span>User ID: <strong>{bookingDetails.userId}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>Seats: <strong>{bookingDetails.noOfSeats}</strong></span>
            </div>
          </div>
        </div>

        {/* Payment Breakdown */}
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-700">Payment Breakdown</h3>
          <div className="border border-gray-200 rounded-lg p-4 space-y-2 text-sm text-gray-700">
            <div className="flex justify-between"><span>Base Fare</span><span>${baseFare}</span></div>
            <div className="flex justify-between"><span>Taxes & Fees</span><span>${taxes}</span></div>
            <div className="flex justify-between font-bold text-gray-800 border-t border-gray-200 pt-2">
              <span>Total</span><span>${totalCost}</span>
            </div>
          </div>
        </div>

        <button
          onClick={proceedToPayment}
          disabled={timeLeft <= 0}
          className={`mt-4 w-full ${timeLeft <= 0 ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-[#C0392B] to-[#C0392B] hover:from-[#A93226] hover:to-[#A93226]"} text-white font-semibold py-3 rounded-xl shadow-lg transition-all`}
        >
          Proceed to Payment
        </button>
      </motion.div>

      {/* Center-screen Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm text-center">
            <h2 className="text-xl font-bold text-red-600 mb-4">Booking Cancelled</h2>
            <p className="mb-6 text-gray-700">
              Your booking was not completed in time and has been automatically cancelled.
            </p>
            <button
              onClick={closeModal}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingSummary;
