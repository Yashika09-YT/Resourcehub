"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MoveRight, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * ExpertTabs Component
 * 
 * Clones the expert showcase section with horizontal category tabs and expert cards.
 * Features: Jonathan A., Marianne F., Joao J., and Louis S.
 */

interface Expert {
  id: string;
  name: string;
  title: string;
  image: string;
}

const CATEGORIES = [
  "Writers",
  "Data Analysts",
  "Consultants",
  "Product Developers",
  "Researchers",
];

const WRITERS: Expert[] = [
  {
    id: "jonathan",
    name: "Jonathan A.",
    title: "Medical writer",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_AnaLuizaCassinDuz-7.jpg", // Note: Using available assets that match the visual layout
  },
  {
    id: "marianne",
    name: "Marianne F.",
    title: "Scientific editor",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_MarianneFish200422-4.jpg",
  },
  {
    id: "joao",
    name: "Joao J.",
    title: "Scientific writer",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_JoaoJaneiro-5.jpg",
  },
  {
    id: "louis",
    name: "Louis S.",
    title: "Freelance grant writer",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Writer_LouisSantodonato-6.jpg",
  },
];

export default function ExpertTabs() {
  const [activeTab, setActiveTab] = useState("Writers");

  return (
    <section className="bg-[#f5f7f5] py-[80px] w-full">
      <div className="container mx-auto px-6 max-w-[1140px]">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <ul className="flex space-x-8 border-b-0">
            {CATEGORIES.map((category) => (
              <li key={category} className="relative">
                <button
                  onClick={() => setActiveTab(category)}
                  className={`pb-2 text-[14px] font-medium transition-colors duration-300 ${
                    activeTab === category
                      ? "text-[#1e3741] border-b-2 border-[#2d5d67]"
                      : "text-[#555555] hover:text-[#1e3741]"
                  }`}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Expert Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[30px] mb-12">
          {WRITERS.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-[4px] overflow-hidden card-shadow group cursor-pointer transition-all duration-300"
            >
              <div className="relative aspect-[1/1.1] overflow-hidden">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover transition-opacity duration-300 group-hover:opacity-90 grayscale-[0.2]"
                />
              </div>
              <div className="p-[20px]">
                <h3 className="text-[18px] font-bold text-[#1e3741] mb-1 leading-tight">
                  {expert.name}
                </h3>
                <p className="text-[14px] text-[#4b5563] font-normal">
                  {expert.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <a
            href="#"
            className="flex items-center text-[#2d5d67] font-semibold text-[16px] hover:opacity-85 transition-opacity border-b-2 border-[#2d5d67] pb-0.5"
          >
            View our network of experts
            <MoveRight className="ml-2 w-5 h-5" />
          </a>

          <div className="flex space-x-3">
            <button className="w-10 h-10 rounded-full bg-[#2d5d67] flex items-center justify-center text-white hover:opacity-90 transition-opacity">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-10 h-10 rounded-full bg-[#2d5d67] flex items-center justify-center text-white hover:opacity-90 transition-opacity">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}