import React from 'react';

const Preloader = () => {
  return (
    <div className="fixed inset-0 bg-[#F7F052] flex items-center justify-center z-[100]">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter animate-pulse">
        Creatorise<span className="animate-blink">.</span>
      </h1>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default Preloader;
