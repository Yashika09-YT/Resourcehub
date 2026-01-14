"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = ["Writers", "Data Analysts", "Consultants", "Product Developers", "Researchers"];

const experts = {
  Writers: [
    { name: "Benan D.", role: "Cognitive Scientist", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop" },
    { name: "Marcus M.", role: "Research Consultant", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop" },
    { name: "Victoria O.", role: "Academic Researcher", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop" },
    { name: "Tiago V.", role: "Diagnostics Scientist", image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=300&h=300&fit=crop" },
  ],
  "Data Analysts": [
    { name: "Sarah K.", role: "Data Scientist", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop" },
    { name: "James L.", role: "Analytics Expert", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop" },
    { name: "Emily R.", role: "Statistical Analyst", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=300&fit=crop" },
    { name: "David M.", role: "Business Intelligence", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
  ],
  Consultants: [
    { name: "Michael P.", role: "Strategy Consultant", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop" },
    { name: "Lisa W.", role: "Research Advisor", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" },
    { name: "Robert H.", role: "Clinical Consultant", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" },
    { name: "Anna S.", role: "Medical Consultant", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop" },
  ],
  "Product Developers": [
    { name: "Chris B.", role: "Product Manager", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop" },
    { name: "Nina T.", role: "UX Researcher", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop" },
    { name: "Alex G.", role: "Innovation Lead", image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop" },
    { name: "Sophie M.", role: "Product Designer", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop" },
  ],
  Researchers: [
    { name: "Dr. John K.", role: "Principal Researcher", image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop" },
    { name: "Dr. Maria L.", role: "Lab Director", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&h=300&fit=crop" },
    { name: "Dr. Ahmed R.", role: "Research Scientist", image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=300&h=300&fit=crop" },
    { name: "Dr. Emma W.", role: "Clinical Researcher", image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop" },
  ],
};

export function ExpertsShowcase() {
  const [activeCategory, setActiveCategory] = useState("Writers");

  return (
    <section className="bg-[#f7f9f8] py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-8 mb-12 border-b border-gray-200">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`pb-4 text-lg font-medium transition-all relative ${
                activeCategory === category
                  ? "text-teal-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {category}
              {activeCategory === category && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-700 rounded-t"></div>
              )}
            </button>
          ))}
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {experts[activeCategory as keyof typeof experts].map((expert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden group cursor-pointer"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{expert.name}</h3>
                <p className="text-sm text-gray-600">{expert.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between">
          <Link
            href="/experts"
            className="text-teal-700 font-medium hover:underline flex items-center gap-2 group"
          >
            View our network of experts
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
