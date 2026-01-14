import React from 'react';
import Image from 'next/image';

const AwardsNews = () => {
  const mediaLogos = [
    {
      name: 'NASA',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/hp-nasa-active-27.svg',
      isActive: true,
    },
    {
      name: 'Forbes',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Forbes_Inactive-28.svg',
      isActive: false,
    },
    {
      name: 'Entrepreneur',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Entrepreneur_Inactive-29.svg',
      isActive: false,
    },
    {
      name: 'Nature',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Nature_Inactive-30.svg',
      isActive: false,
    },
    {
      name: 'CNBC',
      // Falls back to a reliable path or omission as per guidelines if not in listed assets, 
      // but provided images cover the main requirement. Adding a placeholder for layout consistency if needed.
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Forbes_Inactive-28.svg',
      isActive: false,
    }
  ];

  return (
    <section className="bg-[#000000] text-white pt-[110px] pb-[80px]">
      <div className="container mx-auto max-w-[1140px] px-[15px]">
        {/* News Headlines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] md:gap-[130px] mb-[80px]">
          <div>
            <h2 className="text-white text-[36px] md:text-[48px] leading-[1.1] md:leading-[1.1] font-normal tracking-[-0.02em] mb-0 font-display">
              Kolabtree Wins NASA&apos;s $175 Million Open Innovation Multi-Contract
            </h2>
          </div>
          <div>
            <h2 className="text-[#555555] text-[36px] md:text-[48px] leading-[1.1] md:leading-[1.1] font-normal tracking-[-0.02em] mb-0 font-display">
              Scientists Are A New Force In The Freelance Revolution: Meet Kolabtree
            </h2>
          </div>
        </div>

        {/* Media Logos Ribbon */}
        <div className="flex flex-wrap items-center justify-start gap-0 border-t border-[#333333] pt-[60px]">
          {mediaLogos.map((logo, index) => (
            <div 
              key={index} 
              className={`flex items-center justify-center px-[30px] py-[15px] min-w-[140px] h-[80px] transition-opacity duration-300 ${index !== 0 ? 'border-l border-[#333333]' : ''} ${logo.isActive ? 'bg-[#ffffff]' : 'bg-[#111111] opacity-60'}`}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={40}
                  className={`object-contain ${!logo.isActive ? 'grayscale brightness-[1.5]' : ''}`}
                />
              </div>
            </div>
          ))}
          {/* Fill the remaining horizontal space to match the border if necessary */}
          <div className="flex-grow bg-[#111111] h-[80px] border-l border-[#333333]"></div>
        </div>
      </div>
    </section>
  );
};

export default AwardsNews;