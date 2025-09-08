import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BookingForm from "../components/booking/BookingForm";
import BookingSummary from "../components/booking/BookingSummary";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useParams } from "react-router-dom";

const BookingPage = () => {
  const { flightId } = useParams();
  const [bookingRequest, setBookingRequest] = useState(null);

  const handleConfirmBooking = (details) => {
    setBookingRequest(details);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-gray-100">
      <Header />

      <main className="flex-grow container mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <AnimatePresence mode="wait">
          {!bookingRequest ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <BookingForm onConfirm={handleConfirmBooking} flightId={flightId} />
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <BookingSummary bookingRequest={bookingRequest}
              onCancel={() => setBookingRequest(null)}/>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right panel */}
        <div className="space-y-6">
          <img
            src="https://images.pexels.com/photos/2405101/pexels-photo-2405101.jpeg"
            alt="Airplane"
            className="rounded-2xl shadow-xl object-cover w-full h-[350px]"
          />
          <div className="bg-white shadow-lg rounded-xl p-6 space-y-3">
            <h3 className="font-semibold flex items-center gap-2 text-indigo-700">Safety & Guidelines</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>✔ Masks recommended during flight</li>
              <li>✔ Carry valid government-issued ID</li>
              <li>✔ Baggage allowance applies per airline</li>
              <li>✔ Refund within 24 hours of booking</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookingPage;
