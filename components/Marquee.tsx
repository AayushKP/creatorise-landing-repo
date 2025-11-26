import React from 'react';

// FIX: Changed MarqueeItem to a React.FC to correctly handle the 'key' prop.
const MarqueeItem: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center space-x-4 mx-4">
    <span className="text-2xl font-bold tracking-tighter">{text}</span>
    <span className="w-3 h-3 bg-[#FF6AC2] rotate-45"></span>
  </div>
);

const Marquee = () => {
  const items = [
    'UNLIMITED CREATIVITY',
    'RADICAL DESIGN',
    'NEOBRUTALIST VIBES',
    'BUILD BOLD',
    'PIXEL PERFECT',
    'CODE & CANVAS',
    'PURE IMAGINATION',
  ];
  const marqueeContent = [...items, ...items, ...items, ...items]; 

  return (
    <div className="bg-[#1E1E1E] text-white py-4 border-b-4 border-[#1E1E1E] overflow-hidden whitespace-nowrap">
      <div className="animate-marquee inline-flex">
        {marqueeContent.map((item, index) => (
          <MarqueeItem key={index} text={item} />
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;