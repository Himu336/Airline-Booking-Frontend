import React from 'react';
import { useNavigate } from 'react-router-dom';

const SearchResults = ({ flights }) => {
  const navigate = useNavigate();

  if (!flights) return null;
  if (flights.length === 0)
    return <p className="text-center mt-8">No flights found for this route.</p>;

  const handleBookClick = (flightId) => {
    navigate(`/book/${flightId}`);
  };

  return (
    <div className="mt-8 w-full">
      <h2 className="text-2xl font-bold mb-4 text-center">Available Flights</h2>
      <div className="space-y-4">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-center"
          >
            {/* Flight Info */}
            <div className="flex items-center mb-4 md:mb-0">
              <div className="text-center md:text-left">
                <p className="font-bold">{flight.flightNumber || "N/A"}</p>
                <p className="text-sm text-gray-600">{flight.airplaneDetail?.modelNumber || "N/A"}</p>
                <p className="text-sm text-gray-600">Capacity: {flight.airplaneDetail?.capacity || "N/A"}</p>
              </div>
            </div>

            {/* Route Info */}
            <div className="flex items-center text-center">
              <div className="px-4">
                <p className="font-bold">{flight.departureAirport?.code || "N/A"}</p>
                <p className="text-sm text-gray-600">{flight.departureAirport?.City?.name || "N/A"}</p>
                <p className="text-sm text-gray-500">
                  {flight.departureTime ? new Date(flight.departureTime).toLocaleTimeString() : "N/A"}
                </p>
              </div>
              <div className="px-4 text-gray-500">&rarr;</div>
              <div className="px-4">
                <p className="font-bold">{flight.arrivalAirport?.code || "N/A"}</p>
                <p className="text-sm text-gray-600">{flight.arrivalAirport?.City?.name || "N/A"}</p>
                <p className="text-sm text-gray-500">
                  {flight.arrivalTime ? new Date(flight.arrivalTime).toLocaleTimeString() : "N/A"}
                </p>
              </div>
            </div>

            {/* Additional Details */}
            <div className="text-center md:text-right mt-4 md:mt-0">
              <p className="font-bold text-lg">₹{flight.price || "N/A"}</p>
              <p className="text-sm text-gray-600">Gate: {flight.boardingGate || "N/A"}</p>
              <p className="text-sm text-gray-600">Seats: {flight.totalSeats || "N/A"}</p>
              <button
                onClick={() => handleBookClick(flight.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
