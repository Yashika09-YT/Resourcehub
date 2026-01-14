"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const categories = ["Writers", "Data Analysts", "Consultants", "Product Developers", "Researchers"];

const experts = [
  { id: 1, name: "Benan D.", role: "Cognitive Scientist", category: "Researchers", image: "https://i.pravatar.cc/400?img=12" },
  { id: 2, name: "Marcus M.", role: "Research Consultant", category: "Consultants", image: "https://i.pravatar.cc/400?img=13" },
  { id: 3, name: "Victoria O.", role: "Academic Researcher", category: "Researchers", image: "https://i.pravatar.cc/400?img=47" },
  { id: 4, name: "Tiago V.", role: "Diagnostics Scientist", category: "Researchers", image: "https://i.pravatar.cc/400?img=33" },
  { id: 5, name: "Sarah K.", role: "Technical Writer", category: "Writers", image: "https://i.pravatar.cc/400?img=45" },
  { id: 6, name: "David L.", role: "Content Strategist", category: "Writers", image: "https://i.pravatar.cc/400?img=14" },
  { id: 7, name: "Emma R.", role: "Medical Writer", category: "Writers", image: "https://i.pravatar.cc/400?img=48" },
  { id: 8, name: "James P.", role: "Scientific Writer", category: "Writers", image: "https://i.pravatar.cc/400?img=15" },
  { id: 9, name: "Lisa M.", role: "Data Scientist", category: "Data Analysts", image: "https://i.pravatar.cc/400?img=49" },
  { id: 10, name: "Robert T.", role: "Business Analyst", category: "Data Analysts", image: "https://i.pravatar.cc/400?img=17" },
  { id: 11, name: "Anna W.", role: "Statistical Analyst", category: "Data Analysts", image: "https://i.pravatar.cc/400?img=44" },
  { id: 12, name: "Michael B.", role: "Analytics Consultant", category: "Data Analysts", image: "https://i.pravatar.cc/400?img=52" },
  { id: 13, name: "Jennifer S.", role: "Strategy Consultant", category: "Consultants", image: "https://i.pravatar.cc/400?img=43" },
  { id: 14, name: "Thomas H.", role: "Management Consultant", category: "Consultants", image: "https://i.pravatar.cc/400?img=59" },
  { id: 15, name: "Rachel G.", role: "Business Consultant", category: "Consultants", image: "https://i.pravatar.cc/400?img=32" },
  { id: 16, name: "Daniel K.", role: "Product Manager", category: "Product Developers", image: "https://i.pravatar.cc/400?img=68" },
  { id: 17, name: "Sophie L.", role: "UX Designer", category: "Product Developers", image: "https://i.pravatar.cc/400?img=41" },
  { id: 18, name: "Alex C.", role: "Product Strategist", category: "Product Developers", image: "https://i.pravatar.cc/400?img=56" },
  { id: 19, name: "Olivia M.", role: "Innovation Lead", category: "Product Developers", image: "https://i.pravatar.cc/400?img=29" },
];

export function ExpertsShowcase() {
  const [activeCategory, setActiveCategory] = useState("Researchers");
  const [currentPage, setCurrentPage] = useState(0);

  const filteredExperts = experts.filter(expert => expert.category === activeCategory);
  const cardsPerPage = 4;
  const totalPages = Math.ceil(filteredExperts.length / cardsPerPage);
  const displayedExperts = filteredExperts.slice(currentPage * cardsPerPage, (currentPage + 1) * cardsPerPage);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(0);
  };

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

  return (
    <section className="w-full bg-[#f7f9f8] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Tabs */}
        <div className="flex gap-8 mb-12 border-b border-gray-200 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`pb-4 px-2 whitespace-nowrap text-sm font-medium transition-all ${
                activeCategory === category
                  ? "text-[#1f6f78] border-b-2 border-[#1f6f78]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {displayedExperts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="aspect-square relative bg-gray-100">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{expert.name}</h3>
                <p className="text-sm text-gray-600">{expert.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between">
          <a
            href="/experts"
            className="text-sm text-gray-700 hover:text-[#1f6f78] hover:underline transition-colors"
          >
            View our network of experts →
          </a>
          <div className="flex gap-3">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className="w-10 h-10 rounded-full bg-[#1f6f78] text-white flex items-center justify-center hover:bg-[#165860] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages - 1}
              className="w-10 h-10 rounded-full bg-[#1f6f78] text-white flex items-center justify-center hover:bg-[#165860] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
