import React, { useState, useEffect } from 'react';

const destinations = [
  {
    id: 1,
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    description: 'Experience the perfect blend of tradition and future',
    shortDesc: 'Ancient temples meet neon dreams',
    highlights: ['Shibuya Crossing', 'Mount Fuji', 'Tokyo Tower'],
    startingPrice: '₹45,999',
    localTime: '+9 GMT'
  },
  {
    id: 2,
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    description: 'The city of lights and eternal romance',
    shortDesc: 'Where art meets architecture',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame'],
    startingPrice: '₹39,999',
    localTime: '+2 GMT'
  },
  {
    id: 3,
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
    description: 'Where luxury meets the future',
    shortDesc: 'Modern marvel in the desert',
    highlights: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah'],
    startingPrice: '₹29,999',
    localTime: '+4 GMT'
  },
  {
    id: 4,
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    description: 'Paradise island with rich cultural heritage',
    shortDesc: 'Tropical paradise meets culture',
    highlights: ['Tanah Lot Temple', 'Ubud Rice Terraces', 'Nusa Dua Beach'],
    startingPrice: '₹32,999',
    localTime: '+8 GMT'
  },
  {
    id: 5,
    name: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
    description: 'The city that never sleeps',
    shortDesc: 'Urban adventures await',
    highlights: ['Times Square', 'Central Park', 'Empire State Building'],
    startingPrice: '₹58,999',
    localTime: '-4 GMT'
  },
  {
    id: 6,
    name: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd',
    description: 'Where nature meets modernity',
    shortDesc: 'Garden city of the future',
    highlights: ['Gardens by the Bay', 'Marina Bay Sands', 'Sentosa Island'],
    startingPrice: '₹28,999',
    localTime: '+8 GMT'
  },
  {
    id: 7,
    name: 'Sydney',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9',
    description: 'Iconic landmarks and beautiful beaches',
    shortDesc: 'Where city meets ocean',
    highlights: ['Opera House', 'Bondi Beach', 'Harbour Bridge'],
    startingPrice: '₹62,999',
    localTime: '+10 GMT'
  },
  {
    id: 8,
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1469796466635-455ede028aca',
    description: 'Mediterranean paradise of white and blue',
    shortDesc: 'Sunset paradise in Aegean',
    highlights: ['Oia Village', 'Blue Domed Churches', 'Volcanic Beaches'],
    startingPrice: '₹49,999',
    localTime: '+3 GMT'
  },
  {
    id: 9,
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8',
    description: 'Crystal clear waters and luxury resorts',
    shortDesc: 'Paradise on Earth',
    highlights: ['Overwater Villas', 'Coral Reefs', 'Water Sports'],
    startingPrice: '₹55,999',
    localTime: '+5 GMT'
  }
];

const DestinationShowcase = () => {
  const [activeDestination, setActiveDestination] = useState(destinations[0]);

  // Auto-rotate destinations with reduced frequency
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDestination(current => {
        const nextIndex = destinations.findIndex(d => d.id === current.id) + 1;
        return destinations[nextIndex] || destinations[0];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative">
      {/* Title */}
      <h2 className="text-2xl font-bold text-white text-center absolute top-6 left-1/2 -translate-x-1/2 z-10">
        Popular Destinations
      </h2>

      {/* Main showcase area */}
      <div 
        className="h-[450px] w-full relative overflow-hidden"
        style={{
          backgroundImage: `url(${activeDestination.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* Content and sidebar */}
        <div className="absolute inset-0 flex items-center justify-between">
          {/* Main content */}
          <div className="w-full max-w-3xl px-24">
            <div className="mt-12">
              {/* Destination name */}
              <h3 className="text-7xl font-bold text-white mb-3">
                {activeDestination.name}
              </h3>
              {/* Short description */}
              <p className="text-2xl text-white/90 mb-6">
                {activeDestination.shortDesc}
              </p>
              {/* Highlights */}
              <div className="space-y-2 mb-8">
                {activeDestination.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    <span className="text-base text-white">{highlight}</span>
                  </div>
                ))}
              </div>
              {/* Price and CTA */}
              <div className="flex items-center space-x-6">
                <div>
                  <p className="text-sm text-white/70">Starting from</p>
                  <p className="text-4xl font-bold text-white">
                    {activeDestination.startingPrice}
                  </p>
                </div>
                <button className="bg-white text-gray-900 px-8 py-3 rounded-full text-sm font-semibold hover:bg-white/90 transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          {/* Sidebar destinations list */}
          <div className="h-full w-[280px] bg-black/30 backdrop-blur-sm flex flex-col">
            <div className="h-full overflow-y-auto py-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
              {destinations.map(destination => (
                <button
                  key={destination.id}
                  className={`group flex items-center space-x-3 py-2.5 px-4 w-full text-left ${
                    activeDestination.id === destination.id 
                      ? 'bg-black/40' 
                      : ''
                  }`}
                  onClick={() => setActiveDestination(destination)}
                >
                  <img 
                    src={destination.image} 
                    alt={destination.name} 
                    className="w-8 h-8 rounded object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-white text-sm font-medium truncate">{destination.name}</h4>
                      <span className="text-white/60 text-xs flex-shrink-0">{destination.country}</span>
                    </div>
                    <p className="text-white/40 text-[11px] mt-0.5">
                      {destination.localTime}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationShowcase;
