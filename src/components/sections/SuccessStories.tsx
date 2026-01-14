import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowRightCircle } from 'lucide-react';

/**
 * SuccessStories component based on the provided design and assets.
 * Theme: Light
 * Styles extracted from: computed_styles and globals_css_file
 */

const stories = [
  {
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story1-23.jpg",
    title: "Design a statistical study",
    cost: "USD 800",
    duration: "1 Month"
  },
  {
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story2-24.jpg",
    title: "Help with medical device innovation",
    cost: "USD 2750",
    duration: "20 Days"
  },
  {
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story3-25.jpg",
    title: "Statistical review of pre-clinical study",
    cost: "USD 500",
    duration: "1 Week"
  }
];

export default function SuccessStories() {
  return (
    <section className="section-spacing bg-white" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '1140px' }}>
        <div className="mb-[40px]">
          <h2 className="font-display text-[#1e3741] text-[36px] font-normal leading-[1.2] tracking-[-0.02em] mb-[12px]">
            Learn from our success stories.
          </h2>
          <p className="text-[14px] text-[#4b5563] leading-[1.6]">
            Kolabtree experts have helped businesses and researchers worldwide take their projects to success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] mb-[40px]">
          {stories.map((story, index) => (
            <div key={index} className="flex flex-col">
              <div className="relative w-full h-[220px] mb-[20px] overflow-hidden rounded-[4px]">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="text-[#1e3741] text-[20px] font-normal leading-tight mb-[12px] h-[56px] flex items-start">
                {story.title}
              </h3>
              <div className="flex items-center gap-[15px] mt-[4px]">
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#555555] uppercase font-semibold">USD 800</span>
                  <span className="text-[14px] text-[#1e3741] mt-[-2px]">{story.cost}</span>
                </div>
                <div className="w-[1px] h-[24px] bg-[#e5e5e5]"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#555555] uppercase font-semibold">Duration</span>
                  <span className="text-[14px] text-[#1e3741] mt-[-2px]">{story.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-[20px]">
          <a
            href="/success-stories"
            className="group flex items-center text-[#2d5d67] font-medium text-[14px] hover:opacity-85 transition-opacity duration-300"
          >
            <span className="border-b border-[#2d5d67]">View all success stories</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>

          <div className="flex items-center gap-[24px]">
            <span className="text-[16px] font-medium text-[#1e3741]">2 / 6</span>
            <div className="flex gap-[8px]">
              <button 
                className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-[#2d5d67] text-white hover:opacity-90 transition-opacity"
                aria-label="Previous story"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button 
                className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-[#2d5d67] text-white hover:opacity-90 transition-opacity"
                aria-label="Next story"
              >
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}