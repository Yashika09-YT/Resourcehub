"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpertProfile {
  name: string;
  title: string;
  image: string;
}

const expertCategories = [
  { id: "writers", label: "Writers" },
  { id: "analysts", label: "Data Analysts" },
  { id: "consultants", label: "Consultants" },
  { id: "developers", label: "Product Developers" },
  { id: "researchers", label: "Researchers" },
];

const expertsData: Record<string, ExpertProfile[]> = {
  writers: [
    {
      name: "Jonathan A.",
      title: "Medical writer",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_JonathanAgnew200422-5.jpg",
    },
    {
      name: "Marianne F.",
      title: "Scientific editor",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_MarianneFish200422-1.jpg",
    },
    {
      name: "Joao J.",
      title: "Scientific writer",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_JoaoJaneiro-2.jpg",
    },
    {
      name: "Louis S.",
      title: "Freelance grant writer",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_LouisSantodonato-3.jpg",
    },
  ],
  // Fallback data for other categories if assets weren't provided specifically
  analysts: [
    { name: "Ahmed E.", title: "Biologist and bioinformatician", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_JonathanAgnew200422-5.jpg" },
    { name: "Dr. Arianna F.", title: "Freelance science writer", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_MarianneFish200422-1.jpg" },
  ],
  consultants: [
    { name: "Dr. Morgana M.", title: "Biomedical scientist", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_JoaoJaneiro-2.jpg" },
    { name: "Dr. Bryan L.", title: "Food scientist", image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_LouisSantodonato-3.jpg" },
  ],
};

export default function ExpertsCarousel() {
  const [activeTab, setActiveTab] = useState("writers");

  return (
    <section className="bg-[#f4f7f6] py-[80px] w-full">
      <div className="container mx-auto max-w-[1170px] px-4">
        {/* Category Tabs */}
        <div className="flex justify-center border-b border-[#e6e6e6] mb-[30px] overflow-hidden">
          <ul className="flex flex-nowrap overflow-x-auto no-scrollbar gap-10">
            {expertCategories.map((category) => (
              <li key={category.id} className="relative">
                <button
                  onClick={() => setActiveTab(category.id)}
                  className={cn(
                    "pb-[15px] pt-[10px] text-[16px] font-medium transition-colors whitespace-nowrap",
                    activeTab === category.id
                      ? "text-[#2d5d67]"
                      : "text-[#555555] hover:text-[#2d5d67]"
                  )}
                >
                  {category.label}
                </button>
                {activeTab === category.id && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2d5d67]" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Carousel Content */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[30px]">
            {(expertsData[activeTab] || expertsData.writers).slice(0, 4).map((expert, idx) => (
              <div 
                key={`${activeTab}-${idx}`} 
                className="bg-white expert-card-shadow overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                style={{ borderRadius: "4px" }}
              >
                <div className="relative aspect-[263/250] overflow-hidden bg-gray-100">
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    fill
                    className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-[#2d5d67]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-[20px] min-h-[90px]">
                  <h3 className="text-[16px] font-semibold text-[#1d353f] mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-[14px] text-[#555555] leading-tight">
                    {expert.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Controls */}
          <div className="mt-10 flex items-center justify-between">
            <a 
              href="/experts" 
              className="flex items-center text-[#2d5d67] font-semibold text-[16px] group transition-all"
            >
              <span className="border-b border-[#2d5d67] pb-1 mr-2">View our network of experts</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="flex gap-4">
              <button 
                className="w-10 h-10 rounded-full bg-[#2d5d67] text-white flex items-center justify-center hover:bg-[#1d353f] transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                className="w-10 h-10 rounded-full bg-[#2d5d67] text-white flex items-center justify-center hover:bg-[#1d353f] transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .expert-card-shadow {
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </section>
  );
}