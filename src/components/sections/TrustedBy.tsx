import React from 'react';
import Image from 'next/image';

const TrustedBy = () => {
  // Mapping of logos based on the assets provided and visual identification from screenshots
  const logos = [
    {
      name: 'NASA',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/hp-nasa-active-27.svg',
      width: 50,
      height: 42,
    },
    {
      name: 'Scripps Research',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/images_1.png',
      width: 154,
      height: 24,
    },
    {
      name: 'Volkswagen',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/images_2.png',
      width: 140,
      height: 24,
    },
    {
      name: 'Peterson\'s',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/images_3.png',
      width: 130,
      height: 24,
    },
  ];

  return (
    <section className="w-full bg-white border-b border-border py-8 lg:py-10">
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
          
          <div className="flex flex-col items-center lg:items-start w-full lg:w-auto">
            <span className="text-[#a0a4a8] text-[13px] font-medium uppercase tracking-wider mb-6 lg:mb-4 block">
              Trusted by
            </span>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 lg:gap-12 grayscale hover:grayscale-0 transition-all duration-300">
              {logos.map((logo) => (
                <div key={logo.name} className="flex items-center justify-center">
                  <Image
                    src={logo.url}
                    alt={`${logo.name} logo`}
                    width={logo.width}
                    height={logo.height}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end w-full lg:w-auto mt-4 lg:mt-0">
            <div className="bg-white px-5 py-3 border border-[#f0f0f0] rounded-sm text-center min-w-[200px] shadow-[0_2px_4px_rgba(0,0,0,0.03)] flex flex-col items-center">
              <span className="text-[12px] font-medium text-[#1e3741] mb-1">
                See our <span className="font-bold">315</span> reviews on
              </span>
              <div className="flex items-center gap-1">
                <svg
                  viewBox="0 0 100 100"
                  className="w-4 h-4 fill-[#00b67a]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M100 38.5H61.8L50 0L38.2 38.5H0L30.9 61L19.1 99.5L50 77L80.9 99.5L69.1 61L100 38.5Z" />
                </svg>
                <span className="text-[14px] font-bold text-[#1e3741] tracking-tight">Trustpilot</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustedBy;