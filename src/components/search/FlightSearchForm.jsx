import React, { useState, useEffect } from "react";

const CityDropdown = ({ label, value, onChange, cities }) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (code) => {
    onChange(code);
    setOpen(false);
  };

  const selectedCity = cities.find((c) => c.code === value);

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full p-3 border border-gray-300 rounded-xl shadow-md text-left flex justify-between items-center bg-white focus:ring-2 focus:ring-[#C0392B]"
      >
        <span>{selectedCity ? selectedCity.name : label}</span>
        <span className="font-semibold">{selectedCity ? selectedCity.code : ""}</span>
      </button>

      {open && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 mt-1 rounded-xl max-h-60 overflow-y-auto shadow-lg">
          {cities.map((city) => (
            <li
              key={city.code}
              onClick={() => handleSelect(city.code)}
              className="flex justify-between px-4 py-2 hover:bg-[#C0392B] hover:text-white cursor-pointer"
            >
              <span>{city.name}</span>
              <span className="font-semibold">{city.code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const FlightSearchForm = ({
  onSearch,
  isLoading,
  initialSearchParams = {},
  variant,
  ...rest
}) => {
  const [from, setFrom] = useState(initialSearchParams.from || "");
  const [to, setTo] = useState(initialSearchParams.to || "");
  const [departureDate, setDepartureDate] = useState(
    initialSearchParams.departureDate || ""
  );
  const [returnDate, setReturnDate] = useState(
    initialSearchParams.returnDate || ""
  );
  const [tripType, setTripType] = useState(
    initialSearchParams.tripType || "one-way"
  );
  const [passengers, setPassengers] = useState(
    initialSearchParams.passengers || 1
  );
  const [travelClass, setTravelClass] = useState(
    initialSearchParams.travelClass || "economy"
  );

  const cities = [
    { name: "Delhi", code: "DEL" },
    { name: "Mumbai", code: "BOM" },
    { name: "Bangalore", code: "BLR" },
    { name: "Chennai", code: "MAA" },
    { name: "Kolkata", code: "CCU" },
    { name: "Hyderabad", code: "HYD" },
    { name: "Ahmedabad", code: "AMD" },
    { name: "Pune", code: "PNQ" },
    { name: "Goa", code: "GOI" },
    { name: "Jaipur", code: "JAI" },
  ];

  const formContainerClass =
    variant === "glass"
      ? "backdrop-blur-md bg-white/30 border border-white/40 shadow-lg"
      : "bg-white shadow-lg";

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      from,
      to,
      departureDate,
      returnDate,
      tripType,
      passengers,
      travelClass,
    });
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSearch}
        className={`rounded-lg p-6 ${formContainerClass}`}
        {...rest}
      >
        {/* Trip Type */}
        <div className="flex items-center mb-6 space-x-8">
          {["one-way", "round-trip"].map((type) => (
            <label key={type} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value={type}
                checked={tripType === type}
                onChange={() => setTripType(type)}
                className="hidden"
              />
              <span
                className={`w-4 h-4 border-2 rounded-full mr-2 flex items-center justify-center transition-colors ${
                  tripType === type
                    ? "border-[#C0392B] bg-[#C0392B]"
                    : "border-gray-300"
                }`}
              >
                {tripType === type && (
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                )}
              </span>
              <span
                className={`text-sm font-medium ${
                  tripType === type ? "text-[#C0392B]" : "text-gray-600"
                }`}
              >
                {type === "one-way" ? "One Way" : "Round Trip"}
              </span>
            </label>
          ))}
        </div>

        {/* Search Fields */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <CityDropdown label="From" value={from} onChange={setFrom} cities={cities} />
          {console.log(from)}
          
          <CityDropdown label="To" value={to} onChange={setTo} cities={cities} />
          {console.log(to)}
          <div className="col-span-2 md:col-span-1">
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C0392B] focus:border-[#C0392B]"
            >
              <option value="economy">Economy</option>
              <option value="premium">Premium Economy</option>
              <option value="business">Business</option>
              <option value="first">First Class</option>
            </select>
          </div>

          <div className="col-span-2 md:col-span-1">
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C0392B] focus:border-[#C0392B]"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
          </div>

          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C0392B] focus:border-[#C0392B] col-span-2 md:col-span-1"
          />

          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className={`p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C0392B] focus:border-[#C0392B] col-span-2 md:col-span-1 ${
              tripType === "one-way" ? " cursor-not-allowed" : ""
            }`}
            disabled={tripType === "one-way"}
          />

          <button
            type="submit"
            className="bg-[#C0392B] text-white p-3 rounded-lg font-medium hover:bg-[#A93226] transition-colors col-span-2"
            disabled={isLoading}
          >
            {isLoading ? "Searching..." : "Search Flights"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FlightSearchForm;
