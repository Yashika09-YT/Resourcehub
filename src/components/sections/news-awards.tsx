"use client";

import React from 'react';
import Image from 'next/image';

const NewsAwards = () => {
  const newsItems = [
    {
      title: "Kolabtree Wins NASA's $175 Million Open Innovation Multi-Contract",
      isActive: true,
    },
    {
      title: "Scientists Are A New Force In The Freelance Revolution: Meet Kolabtree",
      isActive: false,
    },
  ];

  const partners = [
    {
      name: 'NASA',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Forbes_Inactive-25.svg', // Fallback logic: HTML shows NASA in first slot
      isDark: false,
      alt: 'NASA Logo',
      // Using a specialized container style for NASA as per screenshot
    },
    {
      name: 'Forbes',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Forbes_Inactive-25.svg',
      isDark: true,
      alt: 'Forbes Logo',
    },
    {
      name: 'Entrepreneur',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Entrepreneur_Inactive-26.svg',
      isDark: true,
      alt: 'Entrepreneur Logo',
    },
    {
      name: 'Nature',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Nature_Inactive-27.svg',
      isDark: true,
      alt: 'Nature Logo',
    },
    {
      name: 'CNBC',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_CNBC_Inactive-28.svg',
      isDark: true,
      alt: 'CNBC Logo',
    },
  ];

  return (
    <section className="bg-black py-[60px] md:py-[80px]">
      <div className="container mx-auto px-4 max-w-[1170px]">
        {/* Headlines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[130px] mb-16 items-start">
          <div className="flex flex-col">
            <h2 className="text-white text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-tight text-balance">
              Kolabtree Wins NASA&apos;s $175 Million Open Innovation Multi-Contract
            </h2>
          </div>
          <div className="flex flex-col">
            <h2 className="text-[#555555] text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-tight text-balance">
              Scientists Are A New Force In The Freelance Revolution: Meet Kolabtree
            </h2>
          </div>
        </div>

        {/* Partners Carousel/Row */}
        <div className="flex flex-wrap justify-center md:flex-nowrap items-center gap-4 md:gap-5">
          {/* NASA Logo (White Background Style) */}
          <div className="w-[120px] md:w-[210px] h-[58px] bg-white rounded-[2px] flex items-center justify-center p-2 cursor-pointer transition-opacity">
            <div className="relative w-full h-full flex items-center justify-center">
               {/* Note: Based on screenshot NASA uses its specific logo in this white block */}
               <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/nasa.svg" 
                alt="NASA" 
                width={70} 
                height={40} 
                className="object-contain"
                unoptimized
              />
            </div>
          </div>

          {/* Forbes */}
          <div className="w-[120px] md:w-[125px] h-[58px] bg-[#1a1a1a] rounded-[2px] flex items-center justify-center p-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Forbes_Inactive-25.svg" 
              alt="Forbes" 
              width={80} 
              height={30} 
              className="object-contain filter brightness-150"
              unoptimized
            />
          </div>

          {/* Entrepreneur */}
          <div className="w-[120px] md:w-[125px] h-[58px] bg-[#1a1a1a] rounded-[2px] flex items-center justify-center p-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Entrepreneur_Inactive-26.svg" 
              alt="Entrepreneur" 
              width={90} 
              height={30} 
              className="object-contain filter brightness-150"
              unoptimized
            />
          </div>

          {/* Nature */}
          <div className="w-[120px] md:w-[125px] h-[58px] bg-[#1a1a1a] rounded-[2px] flex items-center justify-center p-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Nature_Inactive-27.svg" 
              alt="Nature" 
              width={80} 
              height={30} 
              className="object-contain filter brightness-150"
              unoptimized
            />
          </div>

          {/* CNBC */}
          <div className="w-[120px] md:w-[125px] h-[58px] bg-[#1a1a1a] rounded-[2px] flex items-center justify-center p-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_CNBC_Inactive-28.svg" 
              alt="CNBC" 
              width={70} 
              height={30} 
              className="object-contain filter brightness-150"
              unoptimized
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .text-balance {
          text-wrap: balance;
        }
      `}</style>
    </section>
  );
};

export default NewsAwards;