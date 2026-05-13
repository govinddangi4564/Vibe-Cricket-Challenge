import React from 'react';

const Stadium2D = () => {
  return (
    <div className="absolute inset-0 bg-night-sky overflow-hidden flex items-center justify-center">
      {/* Stadium Lights (Decorative Ring) */}
      <div className="absolute top-[10%] w-[120%] h-[150px] border-[1px] border-dashed border-white/20 rounded-[50%] opacity-30 scale-x-125" />
      <div className="absolute top-[8%] w-[110%] h-[130px] border-[1px] border-dotted border-premium-neon/30 rounded-[50%] opacity-20 scale-x-125" />

      {/* Field */}
      <div className="relative w-[150%] h-[150%] flex items-center justify-center translate-y-[20%]">
        {/* Concentric Field Rings */}
        <div className="absolute w-full h-full bg-[#1a3a1a] field-ring scale-110" />
        <div className="absolute w-[90%] h-[90%] bg-field-1 field-ring" />
        <div className="absolute w-[80%] h-[80%] bg-field-2 field-ring" />
        <div className="absolute w-[70%] h-[70%] bg-field-3 field-ring" />
        <div className="absolute w-[60%] h-[60%] bg-field-4 field-ring" />
        
        {/* Pitch / Crease Area */}
        <div className="absolute w-[150px] h-[400px] bg-[#d2b48c]/20 border-x-2 border-white/20 rotate-x-[60deg] z-0" />
      </div>

      {/* Floodlights */}
      <div className="absolute top-20 left-10 w-1 h-60 bg-white/10">
        <div className="absolute -top-4 -left-4 w-10 h-6 bg-white rounded shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
      </div>
      <div className="absolute top-20 right-10 w-1 h-60 bg-white/10">
        <div className="absolute -top-4 -left-4 w-10 h-6 bg-white rounded shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
      </div>
    </div>
  );
};

export default Stadium2D;
