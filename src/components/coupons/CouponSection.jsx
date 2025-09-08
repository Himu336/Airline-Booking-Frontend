import React, { useState } from 'react';
import Confetti from 'react-confetti'; // npm install react-confetti

const coupons = [
  { id: 1, code: 'EBIRD2000' },
  { id: 2, code: 'STUDENT12' },
  { id: 3, code: 'NEWFLY098' },
];

const CouponSection = () => {
  const [copiedCode, setCopiedCode] = useState('');
  const [burst, setBurst] = useState(false);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code)
      .then(() => {
        setCopiedCode(code);
        setBurst(true);
        setTimeout(() => {
          setCopiedCode('');
          setBurst(false);
        }, 12000); // hide after 2s
      })
      .catch((err) => console.error('Failed to copy: ', err));
  };

  return (
    <section className="py-11 relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">Exclusive Travel Deals</h2>
      <p className="text-lg text-gray-600 text-center mb-6 max-w-2xl mx-auto">
        Unlock incredible savings on your next adventure! Click a coupon to copy it and celebrate your savings!
      </p>

      <div className="flex flex-row gap-12 justify-center items-end w-full flex-wrap">
        {coupons.map((coupon, idx) => (
          <div
            key={coupon.id}
            className="relative w-80 h-44 bg-white shadow-xl flex flex-col justify-center items-center cursor-pointer"
            style={{ borderRadius: '20px', boxShadow: '0 8px 24px 0 rgba(0,0,0,0.08)' }}
            onClick={() => handleCopy(coupon.code)}
          >
            {/* Top colored bar */}
            <div className="absolute top-0 left-0 w-full h-8 rounded-t-2xl flex items-center justify-between px-4" style={{ background: '#C0392B' }}>
              <div className="w-12 h-8" style={{ background: 'linear-gradient(135deg, #d97706 60%, #b91c1c 100%)', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold', fontSize: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                3B
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-6 bg-[#d97706] rounded"></div>
                <div className="w-6 h-2 bg-[#d97706] rounded"></div>
              </div>
            </div>

            {/* Coupon code */}
            <div className="flex-1 flex flex-col justify-center items-center w-full relative">
              <span className="text-2xl font-bold tracking-widest text-gray-800 bg-white px-6 py-2 rounded shadow-sm border border-blue-100">
                {coupon.code}
              </span>

              {/* Copied indicator */}
              {copiedCode === coupon.code && (
                <div className="absolute -top-6 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Copied!
                </div>
              )}
            </div>

            {/* Right yellow box and barcode */}
            <div className="absolute right-0 top-10 flex flex-col items-center pr-2">
              <div className="w-10 h-7 mb-2 text-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #d97706 60%, #b91c1c 100%)', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold' }}>DC</div>
              <div className="w-16 h-6 bg-white flex items-end gap-0.5">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className={`h-full ${i % 2 === 0 ? 'w-1.5' : 'w-0.5'} bg-black rounded`}></div>
                ))}
              </div>
            </div>

            {/* Notches */}
            <div className="absolute -left-3 top-8 w-6 h-6 bg-blue-50 rounded-full border-2 border-blue-100"></div>
            <div className="absolute -left-3 bottom-8 w-6 h-6 bg-blue-50 rounded-full border-2 border-blue-100"></div>
            <div className="absolute -right-3 top-8 w-6 h-6 bg-blue-50 rounded-full border-2 border-blue-100"></div>
            <div className="absolute -right-3 bottom-8 w-6 h-6 bg-blue-50 rounded-full border-2 border-blue-100"></div>

            {/* Dotted line */}
            <div className="absolute top-8 right-16 h-24 border-r-2 border-dotted" style={{ borderColor: '#38bdf8' }}></div>

            {/* Decorative colored lines */}
            <div className="absolute bottom-6 left-10 w-24 h-2 rounded" style={{ background: idx === 0 ? '#3b82f6' : '#facc15' }}></div>
            <div className="absolute bottom-6 left-10 w-24 h-2 rounded" style={{ background: idx === 0 ? '#3b82f6' : '#b91c1c' }}></div>
            <div className="absolute bottom-10 left-20 w-12 h-1 rounded" style={{ background: idx === 0 ? '#f87171' : '#d97706' }}></div>
          </div>
        ))}

        {/* Confetti Burst */}
        {burst && <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={100} recycle={false} />}
      </div>
    </section>
  );
};

export default CouponSection;
