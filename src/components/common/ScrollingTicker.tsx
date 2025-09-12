import React from 'react';

const ScrollingTicker: React.FC = () => {
  const tickerItems = [
    "🐾 New adoption center opening next month",
    "🏥 Free vaccination drive this weekend",
    "🎉 Pet training workshops available",
    "📞 24/7 emergency hotline: (555) 911-PETS",
    "🎁 Special discounts on pet supplies",
  ];

  return (
    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 overflow-hidden">
      <div className="animate-scroll whitespace-nowrap">
        {tickerItems.map((item, index) => (
          <span key={index} className="mx-8 font-medium">
            {item}
          </span>
        ))}
        {/* Duplicate for seamless scrolling */}
        {tickerItems.map((item, index) => (
          <span key={`duplicate-${index}`} className="mx-8 font-medium">
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ScrollingTicker;