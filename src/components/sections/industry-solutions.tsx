"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronRight } from "lucide-react";

/**
 * IndustrySolutions Component
 * Clones the "Our experts solve problems" section with industry-specific tabs,
 * icon-based highlights, and expert profile cards.
 */

interface ServiceHighlight {
  icon: string;
  title: string;
}

interface IndustryExpert {
  name: string;
  role: string;
  image: string;
  rating: number;
  location: string;
  rate: string;
  experience: string;
}

interface IndustryData {
  id: string;
  label: string;
  description: string;
  highlights: ServiceHighlight[];
  experts: IndustryExpert[];
}

const industries: IndustryData[] = [
  {
    id: "biotech",
    label: "Biotech",
    description: "Consult experts with research and industry experience in biologics, CRISPR, gene therapies, DNA sequencing, and more. Our experts have experience in both academia and large biopharma companies, and can provide research, analytical and writing support.",
    highlights: [
      {
        icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-drug-07-04-2022-17.svg",
        title: "Drug discovery and research"
      },
      {
        icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-biostatistics-07-04-2022-18.svg",
        title: "Biostatistics and data support"
      },
      {
        icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-contract-07-04-2022-19.svg",
        title: "Contract scientific writing"
      }
    ],
    experts: [
      {
        name: "Natasha B.",
        role: "Freelance science writer and editor",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Natasha-Beeton-07-04-2022-6.jpg",
        rating: 5,
        location: "South Africa",
        rate: "USD 55",
        experience: "13+ years of experience in research and writing"
      },
      {
        name: "Paolo E.",
        role: "Freelance clinical statistician",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Paolo-Eusebi-07-04-2022-7.jpg",
        rating: 4,
        location: "Italy",
        rate: "USD 50",
        experience: "15+ years of experience in clinical research"
      },
      {
        name: "Khoa N.",
        role: "Biotech startup strategy consultant",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Khoa-Nguyen-07-04-2022-8.jpg",
        rating: 5,
        location: "United States",
        rate: "USD 200",
        experience: "13+ years of experience in research & entrepreneurship"
      }
    ]
  },
  {
    id: "medical-devices",
    label: "Medical Devices",
    description: "Our medical device consultants help with MDR/IVDR compliance, CER/PER writing, and product development. Leverage the expertise of PhD-qualified specialists to navigate regulatory pathways across global markets.",
    highlights: [
      {
        icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-drug-07-04-2022-17.svg", // Fallback icon
        title: "Regulatory compliance"
      },
      {
        icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-contract-07-04-2022-19.svg",
        title: "Clinical evaluation reports"
      }
    ],
    experts: [
      {
        name: "Dr. Ahmed E.",
        role: "Biologist and bioinformatician",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Paolo-Eusebi-07-04-2022-7.jpg",
        rating: 5,
        location: "United Kingdom",
        rate: "USD 75",
        experience: "15+ years of experience in clinical research"
      }
    ]
  },
  { id: "pharma", label: "Pharma", description: "Pharmaceutical experts for CMC applications, drug discovery, and regulatory writing.", highlights: [], experts: [] },
  { id: "education", label: "Education", description: "Education specialists for curriculum development and psychology research.", highlights: [], experts: [] },
  { id: "publishers", label: "Publishers", description: "Scientific editors and subject matter experts for authoritative content creation.", highlights: [], experts: [] },
  { id: "cosmetics", label: "Cosmetics", description: "Experts in all-natural formulations and FDA compliance for skincare products.", highlights: [], experts: [] }
];

const RatingStars = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-0.5 my-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={12}
          fill={star <= rating ? "#4CAE4C" : "none"}
          className={star <= rating ? "text-[#4CAE4C]" : "text-[#E6E6E6]"}
        />
      ))}
    </div>
  );
};

export default function IndustrySolutions() {
  const [activeTab, setActiveTab] = useState("biotech");

  const currentIndustry = industries.find((ind) => ind.id === activeTab) || industries[0];

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-4 max-w-[1170px]">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-[36px] font-semibold text-[#1D353F] leading-[1.2] mb-2">
            Our experts solve problems
          </h2>
          <p className="text-[14px] text-[#555555] opacity-80">
            Across six major industries
          </p>
        </div>

        {/* Industry Tabs */}
        <div className="flex flex-wrap border-b border-[#E6E6E6] mb-10 overflow-x-auto no-scrollbar">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveTab(ind.id)}
              className={`px-6 py-4 text-[16px] font-medium transition-all relative ${
                activeTab === ind.id
                  ? "text-[#2D5D67]"
                  : "text-[#555555] hover:text-[#2D5D67]"
              }`}
            >
              {ind.label}
              {activeTab === ind.id && (
                <div className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#2D5D67]" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Description & Icons */}
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.6] text-[#555555] mb-8">
              {currentIndustry.description}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {currentIndustry.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="bg-[#F4F7F6] p-4 flex flex-col items-center text-center rounded-[4px] hover:shadow-sm transition-shadow border border-transparent hover:border-[#E6E6E6]"
                >
                  <img
                    src={highlight.icon}
                    alt={highlight.title}
                    className="w-8 h-8 mb-3"
                  />
                  <span className="text-[12px] font-medium text-[#1D353F] leading-tight">
                    {highlight.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Expert Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentIndustry.experts.length > 0 ? (
                currentIndustry.experts.map((expert, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E6E6E6] rounded-[8px] p-5 flex flex-col justify-between hover:shadow-lg transition-shadow"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E6E6E6]">
                          <Image
                            src={expert.image}
                            alt={expert.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-[16px] font-semibold text-[#2D5D67]">
                            {expert.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-[14px] text-[#555555] leading-[1.3] mb-1 min-h-[36px]">
                        {expert.role}
                      </p>
                      <RatingStars rating={expert.rating} />
                      <div className="text-[12px] text-[#555555] mt-3 space-y-1">
                        <p>{expert.location} | {expert.rate}</p>
                        <p className="opacity-90">{expert.experience}</p>
                      </div>
                    </div>
                    <button className="mt-5 w-full py-2 px-4 border border-[#2D5D67] text-[#2D5D67] text-[14px] font-medium rounded-[4px] hover:bg-[#2D5D67] hover:text-white transition-colors">
                      View Profile
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-[#555555] bg-[#F4F7F6] rounded-[8px]">
                  Experts for this category will be available soon.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-12 flex justify-start">
          <a
            href="/experts"
            className="group flex items-center gap-2 text-[16px] font-medium text-[#1D353F] hover:text-[#2D5D67] transition-colors border-b border-[#2D5D67] pb-1"
          >
            View our network of experts
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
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
      `}</style>
    </section>
  );
}