import React, { useState } from "react";
import { PlaneTakeoff, User, Mail, Phone, IdCard, Calendar } from "lucide-react";

const BookingForm = ({ flightId, onConfirm }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "Male",
    age: "",
    noOfSeats: "1",
    idType: "Passport",
    idNumber: "",
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.idNumber) {
      setError("Please fill all required fields.");
      return;
    }

    const bookingRequest = { ...formData, flightId };
    onConfirm(bookingRequest); // Send booking data to BookingPage
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-8 border">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
        <PlaneTakeoff className="w-6 h-6 text-indigo-600" />
        Flight Booking - ID:{" "}
        <span className="font-mono bg-gray-100 px-2 py-1 rounded">{flightId}</span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
            <input
              type="text"
              id="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="pl-10 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium">Email</label>
          <div className="relative mt-1">
            <Mail className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="pl-10 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <div className="relative mt-1">
            <Phone className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
              className="pl-10 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
        </div>

        {/* Gender & Age */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Gender</label>
            <select
              id="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Age</label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
              <input
                type="number"
                id="age"
                value={formData.age}
                onChange={handleChange}
                className="pl-10 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                required
              />
            </div>
          </div>
        </div>

        {/* Seats */}
        <div>
          <label className="block text-sm font-medium">Seats</label>
          <select
            id="noOfSeats"
            value={formData.noOfSeats}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            {[...Array(6)].map((_, i) => (
              <option key={i + 1}>{i + 1}</option>
            ))}
          </select>
        </div>

        {/* ID Proof */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">ID Type</label>
            <select
              id="idType"
              value={formData.idType}
              onChange={handleChange}
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              <option>Passport</option>
              <option>Aadhaar</option>
              <option>Driving License</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">ID Number</label>
            <div className="relative mt-1">
              <IdCard className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
              <input
                type="text"
                id="idNumber"
                value={formData.idNumber}
                onChange={handleChange}
                className="pl-10 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#C0392B] to-[#C0392B] hover:from-[#A93226] hover:to-[#A93226] text-white font-semibold py-3 rounded-lg shadow-lg transition-all"
        >
          Confirm Booking
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};

export default BookingForm;
