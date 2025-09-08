import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-start gap-8 md:items-center">
        
        {/* About Project */}
        <div className="md:w-1/2 text-gray-700">
          <h2 className="font-bold text-lg text-[#C0392B] mb-2">About SkyConnect</h2>
          <p className="text-sm">
            SkyConnect is a modern flight booking platform designed to simplify travel planning.
            It provides real-time flight searches, seamless bookings, and a user-friendly interface.
            Explore the backend code here: {' '}
            <a href="https://github.com/Himu336/Distributed-Airline-Booking-Backend" 
               className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
               GitHub Repository
            </a>.
          </p>
        </div>

        {/* Contact / Tech */}
        <div className="md:w-1/2 text-gray-600 text-center md:text-right">
          <div className="mb-2">
            <span className="font-semibold">GitHub:</span> {' '}
            <a href="https://github.com/Himu336" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
              github.com/Himu336
            </a>
          </div>
          <div className="mb-2 text-sm">
            <span className="font-semibold">Tech Stack:</span> Node.js + Express REST API, SQL, React, Tailwind CSS
          </div>
          <div className="text-xs">© {new Date().getFullYear()} SkyConnect. All rights reserved.</div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
