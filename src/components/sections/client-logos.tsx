"use client";

import React from 'react';
import Image from 'next/image';

const logos = [
  {
    name: 'Genoox',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Genoox-30.jpg',
    width: 140,
    height: 45,
  },
  {
    name: 'Paris Brain Institute',
    // Fallback text rendering if exact logo asset isn't matched in priority list, 
    // but based on design instructions, we should represent these entities.
    src: null, 
    displayName: 'Paris BrainInstitute',
  },
  {
    name: 'Classic Bakery',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_classic-bakery-29.jpg',
    width: 120,
    height: 50,
  },
  {
    name: 'Penrod',
    src: null,
    displayName: 'penrod',
  },
  {
    name: '3B Scientific',
    src: null,
    displayName: '3B',
  },
  {
    name: 'Chemo Mouthpiece',
    src: null,
    displayName: 'CHEMO MOUTHPIECE',
  }
];

const ClientLogos = () => {
  // Triple the logos to ensure seamless continuous scrolling
  const listLogos = [...logos, ...logos, ...logos];

  return (
    <section className="bg-white border-t border-[#e6e6e6] overflow-hidden py-10">
      <div className="relative">
        {/* Infinite Scroll Container */}
        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {listLogos.map((logo, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 px-8"
              style={{ minWidth: '180px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              {logo.src ? (
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain"
                />
              ) : (
                <span className="text-xl font-bold text-[#1d353f] tracking-tight">
                  {logo.displayName}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default ClientLogos;