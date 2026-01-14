"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

const successStories = [
  { id: 1, title: "AI-Powered Drug Discovery Platform Development", price: "$15,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop", industry: "Pharmaceutical" },
  { id: 2, title: "Clinical Trial Protocol Design for Phase II Study", price: "$8,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop", industry: "Clinical Research" },
  { id: 3, title: "Regulatory Submission for Medical Device FDA Approval", price: "$12,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop", industry: "Medical Devices" },
  { id: 4, title: "Bioprocess Optimization for Monoclonal Antibody Production", price: "$18,500", duration: "4 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop", industry: "Biotechnology" },
  { id: 5, title: "Machine Learning Model for Patient Risk Prediction", price: "$10,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", industry: "Healthcare IT" },
  { id: 6, title: "Cosmetic Product Formulation and Stability Testing", price: "$7,500", duration: "5 Weeks", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop", industry: "Cosmetics" },
  { id: 7, title: "Educational Curriculum Development for Online Learning", price: "$6,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop", industry: "Education" },
  { id: 8, title: "Statistical Analysis for Clinical Research Publication", price: "$4,500", duration: "3 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", industry: "Academic Research" },
  { id: 9, title: "Protein Purification Process Development", price: "$9,000", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop", industry: "Biotechnology" },
  { id: 10, title: "Regulatory Writing for IND Submission", price: "$11,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop", industry: "Pharmaceutical" },
  { id: 11, title: "Data Science Consulting for Healthcare Analytics", price: "$13,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", industry: "Healthcare" },
  { id: 12, title: "Quality Management System Implementation ISO 13485", price: "$16,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop", industry: "Medical Devices" },
  { id: 13, title: "Scientific Manuscript Editing and Journal Submission", price: "$2,500", duration: "2 Weeks", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop", industry: "Academic Publishing" },
  { id: 14, title: "Bioinformatics Analysis for Genomic Data", price: "$8,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop", industry: "Life Sciences" },
  { id: 15, title: "Product Development Strategy for Biotech Startup", price: "$14,000", duration: "8 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop", industry: "Biotechnology" },
  { id: 16, title: "Clinical Evaluation Report for CE Marking", price: "$9,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop", industry: "Medical Devices" },
  { id: 17, title: "Natural Language Processing for Medical Records", price: "$12,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop", industry: "Healthcare IT" },
  { id: 18, title: "Formulation Development for Sustained Release Tablet", price: "$10,500", duration: "2 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop", industry: "Pharmaceutical" },
];

export default function AllSuccessStories() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStories = successStories.filter((story) =>
    story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Success Stories</h1>
          <p className="text-gray-600">Explore how our experts have delivered exceptional results</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search success stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-sm text-gray-600 mb-6">
          Showing <span className="font-medium text-gray-900">{filteredStories.length}</span> success stories
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <Link
              key={story.id}
              href={`/success-stories/${story.id}`}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
            >
              <div className="aspect-video relative bg-gray-200">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium mb-3">
                  {story.industry}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {story.title}
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-gray-500">Price: </span>
                    <span className="font-semibold text-gray-900">{story.price}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration: </span>
                    <span className="font-semibold text-gray-900">{story.duration}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No success stories found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
