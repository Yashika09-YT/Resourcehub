import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, MoveRight } from 'lucide-react';

interface SuccessStory {
  id: number;
  image: string;
  title: string;
  budget: string;
  timeline: string;
}

const successStories: SuccessStory[] = [
  {
    id: 1,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story1-20.jpg",
    title: "Design a statistical study",
    budget: "USD 800",
    timeline: "1 Month",
  },
  {
    id: 2,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story2-21.jpg",
    title: "Help with medical device innovation",
    budget: "USD 2750",
    timeline: "20 Days",
  },
  {
    id: 3,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_Large_Desktop_Success_Story1-20.jpg", // Fallback to relevant first image
    title: "Statistical review of pre-clinical study",
    budget: "USD 500",
    timeline: "1 Week",
  }
];

const SuccessStories = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1170px] px-4">
        <header className="mb-[40px]">
          <h2 className="text-[36px] font-semibold text-[#1d353f] leading-[1.2] mb-[15px] font-sans">
            Learn from our success stories.
          </h2>
          <p className="text-[16px] text-[#555555] max-w-[480px] leading-[1.6]">
            Kolabtree experts have helped businesses and researchers worldwide take their projects to success.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mb-[40px]">
          {successStories.map((story) => (
            <div key={story.id} className="flex flex-col">
              <div className="relative aspect-[4/3] mb-[20px] overflow-hidden rounded-[4px]">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h3 className="text-[22px] font-semibold text-[#1d353f] mb-[12px] leading-[1.3] line-clamp-2 min-h-[58px]">
                {story.title}
              </h3>
              <div className="flex items-center text-[14px] text-[#555555]">
                <span className="font-medium mr-[20px] uppercase tracking-wider">{story.budget}</span>
                <span className="text-[#888]">{story.timeline}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#e6e6e6] pt-[30px]">
          <a 
            href="/success-stories" 
            className="flex items-center text-[#2d5d67] font-medium text-[16px] hover:underline underline-offset-4 group"
          >
            View all success stories 
            <MoveRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          <div className="flex items-center space-x-[20px]">
            <span className="text-[20px] text-[#1d353f] font-semibold">
              2 / 6
            </span>
            <div className="flex space-x-2">
              <button className="w-[36px] h-[36px] rounded-full bg-[#2d5d67] flex items-center justify-center text-white hover:bg-[#234951] transition-colors shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-[36px] h-[36px] rounded-full bg-[#2d5d67] flex items-center justify-center text-white hover:bg-[#234951] transition-colors shadow-sm">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;