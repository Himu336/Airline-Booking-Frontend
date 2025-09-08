import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FlightSearchForm from '../components/search/FlightSearchForm';
import BackgroundImage from '../assets/images/pexels-christine-renard-198055-615060.jpg';
import { searchFlights } from '../services/flightService';

const SearchResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initialSearchParams = location.state?.searchParams || {};
  const [searchParams, setSearchParams] = useState(initialSearchParams);
  const [flights, setFlights] = useState([]);
  const [flightsLoading, setFlightsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [sortOption, setSortOption] = useState('price-asc');

  useEffect(() => {
    const fetchFlightsData = async () => {
      setFlightsLoading(true);
      setError(null);
      try {
        const apiData = await searchFlights(searchParams);
        if (Array.isArray(apiData) && apiData.length > 0) {
          setFlights(apiData);
          setFilteredFlights(apiData);
        } else {
          setFlights([]);
          setFilteredFlights([]);
        }
      } catch (e) {
        setError(e.message);
        setFlights([]);
        setFilteredFlights([]);
      } finally {
        setFlightsLoading(false);
      }
    };
    fetchFlightsData();
  }, [searchParams]);

  useEffect(() => {
    // Sort flights by price
    const sorted = [...flights].sort((a, b) => {
      if (sortOption === 'price-asc') return a.price - b.price;
      if (sortOption === 'price-desc') return b.price - a.price;
      return 0;
    });
    setFilteredFlights(sorted);
  }, [sortOption, flights]);

  const handleSearchModify = (newSearchParams) => {
    setSearchParams(newSearchParams);
  };

  const handleBook = (flightId) => {
    navigate(`/book/${flightId}`);
  };

  // Format UTC time to local HH:MM
  const formatTime = (utcTime) => {
    if (!utcTime) return '--';
    return new Date(utcTime).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Search Modification Section */}
      <div
        className="relative shadow-md py-4 px-4 bg-cover bg-center"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-lg font-bold text-center text-white mb-3">
            Modify Search
          </h2>
          <div className="backdrop-blur-md bg-white/30 rounded-lg p-4 mx-auto border border-white/40 shadow-lg">
            <FlightSearchForm
              onSearch={handleSearchModify}
              initialSearchParams={searchParams}
              variant="glass"
            />
          </div>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Filters Column */}
          <aside className="md:col-span-1 bg-white p-5 rounded-lg shadow-md h-fit sticky top-24">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Filters</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Stops</h3>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> Non-stop
                </label>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> 1 Stop
                </label>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> 2+ Stops
                </label>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Price Range</h3>
                <input type="range" className="w-full accent-[#C0392B]" />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹4000</span>
                  <span>₹10000</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Airlines</h3>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> SkyConnect Airlines
                </label>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> Air India
                </label>
                <label className="flex items-center text-gray-700 text-sm">
                  <input type="checkbox" className="mr-2 w-4 h-4 accent-[#C0392B]" /> IndiGo
                </label>
              </div>
            </div>
            <button className="mt-6 w-full bg-[#C0392B] text-white py-2 rounded-md hover:bg-[#A93226] transition-colors font-semibold">
              Apply Filters
            </button>
          </aside>

          {/* Flight Listings Column */}
          <section className="md:col-span-3">
            <div className="bg-[#C0392B] text-white p-3 rounded-t-lg shadow-md">
              <div className="flex items-center justify-between text-sm font-medium">
                <div className="flex items-center space-x-2 flex-1"> <span>Airline</span> </div>
                <div className="text-center flex-1"> <span>Departure</span> </div>
                <div className="text-center flex-1"> <span>Duration/Stops</span> </div>
                <div className="text-center flex-1"> <span>Arrival</span> </div>
                <div className="text-right flex-1 flex items-center justify-end">
                  <span className="mr-1">Price</span>
                  <select
                    className="p-1 border border-[#A93226] rounded-md focus:ring-1 focus:ring-[#C0392B] focus:border-[#C0392B] text-xs bg-[#A93226] text-white ml-2"
                    value={sortOption}
                    onChange={e => setSortOption(e.target.value)}
                  >
                    <option value="price-asc">Low to High</option>
                    <option value="price-desc">High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {flightsLoading ? (
                <div className="text-center text-gray-600 text-base py-4">Loading flights...</div>
              ) : filteredFlights.length > 0 ? (
                filteredFlights.map((flight) => (
                  <div key={flight.id} className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
                    {/* Airline / Flight */}
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">✈️</div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{flight.airline?.name || 'SkyConnect'}</p>
                        <p className="text-xs text-gray-600">{flight.flightNumber || '--'}</p>
                      </div>
                    </div>

                    {/* Departure */}
                    <div className="text-center">
                      <p className="font-semibold text-base text-gray-900">{formatTime(flight.departureTime)}</p>
                      <p className="text-xs text-gray-600">{flight.departureAirport?.code || '--'}</p>
                      <p className="text-xs text-gray-500">{flight.departureAirport?.City?.name || '--'}</p>
                    </div>

                    {/* Duration / Stops */}
                    <div className="text-center">
                      <p className="text-xs text-gray-500">{flight.stops || 'Direct'}</p>
                      <div className="w-20 h-0.5 bg-gray-300 my-0.5"></div>
                    </div>

                    {/* Arrival */}
                    <div className="text-center">
                      <p className="font-semibold text-base text-gray-900">{formatTime(flight.arrivalTime)}</p>
                      <p className="text-xs text-gray-600">{flight.arrivalAirport?.code || '--'}</p>
                      <p className="text-xs text-gray-500">{flight.arrivalAirport?.City?.name || '--'}</p>
                    </div>

                    {/* Price & Book */}
                    <div className="text-right">
                      <p className="font-bold text-lg text-[#C0392B]">₹{flight.price || '--'}</p>
                      <button
                        onClick={() => handleBook(flight.id)}
                        className="mt-2 px-4 py-1 bg-[#C0392B] text-white rounded hover:bg-[#A93226] text-xs font-semibold"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-600 text-base py-4">No flights found for the selected criteria.</div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SearchResultsPage;
