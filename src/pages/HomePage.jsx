import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FlightSearchForm from '../components/search/FlightSearchForm';
import DestinationShowcase from '../components/destination/DestinationShowcase';
import BackgroundImage from '../assets/images/pexels-christine-renard-198055-615060.jpg';
import CouponSection from '../components/coupons/CouponSection';

const HomePage = () => {
  const navigate = useNavigate();

  const handleSearch = async (searchParams) => {
    navigate('/search-results', { state: { searchParams } });
  };


  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <section
          className="relative py-16 bg-cover bg-center"
          style={{ backgroundImage: `url(${BackgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold text-white mb-4">
                Flight Tickets at Best Prices
              </h1>
              <p className="text-lg text-white/90">
                Book domestic and international flights with confidence
              </p>
            </div>
            
            <div className="w-full max-w-5xl mx-auto">
              <FlightSearchForm onSearch={handleSearch} />
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="py-3 flex justify-center items-center">
          <div className="w-24 h-1 bg-gray-300 rounded-full"></div>
        </div>

        {/* Exclusive Flight Coupons */}
        <CouponSection />

        {/* Broad Separator */}
        <div className="py-3 bg-black">
        </div>

        {/* Explore Top Destinations */}
        <DestinationShowcase />

        {/* Separator */}
        <div className="py-3 bg-black">
        </div>

        {/* Why Choose Us Section */}
        <section className="py-12 bg-gray-100">
          <div className="container mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose SkyConnect?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-3 rounded-xl shadow-lg transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl text-blue-600 mb-4">✈️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Unbeatable Prices</h3>
                <p className="text-gray-600 text-sm leading-relaxed">We scour the globe to bring you the most competitive flight fares, ensuring you get the best value for your money.</p>
              </div>
              <div className="bg-white p-3 rounded-xl shadow-lg transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl text-blue-600 mb-4">✓</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Effortless Booking</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Our intuitive platform and streamlined process make booking your next flight a breeze, from search to confirmation.</p>
              </div>
              <div className="bg-white p-3 rounded-xl shadow-lg transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl text-blue-600 mb-4">📞</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">24/7 Dedicated Support</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Travel with complete peace of mind knowing our expert support team is available around the clock to assist you with any query.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;