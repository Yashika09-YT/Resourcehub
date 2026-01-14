"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const successStories = [
  { id: 1, title: "AI-Powered Drug Discovery Platform Development", price: "$15,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop" },
  { id: 2, title: "Clinical Trial Protocol Design for Phase II Study", price: "$8,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop" },
  { id: 3, title: "Regulatory Submission for Medical Device FDA Approval", price: "$12,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" },
  { id: 4, title: "Bioprocess Optimization for Monoclonal Antibody Production", price: "$18,500", duration: "4 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop" },
  { id: 5, title: "Machine Learning Model for Patient Risk Prediction", price: "$10,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" },
  { id: 6, title: "Cosmetic Product Formulation and Stability Testing", price: "$7,500", duration: "5 Weeks", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop" },
  { id: 7, title: "Educational Curriculum Development for Online Learning", price: "$6,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop" },
  { id: 8, title: "Statistical Analysis for Clinical Research Publication", price: "$4,500", duration: "3 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" },
  { id: 9, title: "Protein Purification Process Development", price: "$9,000", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop" },
  { id: 10, title: "Regulatory Writing for IND Submission", price: "$11,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" },
  { id: 11, title: "Data Science Consulting for Healthcare Analytics", price: "$13,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" },
  { id: 12, title: "Quality Management System Implementation ISO 13485", price: "$16,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop" },
  { id: 13, title: "Scientific Manuscript Editing and Journal Submission", price: "$2,500", duration: "2 Weeks", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop" },
  { id: 14, title: "Bioinformatics Analysis for Genomic Data", price: "$8,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop" },
  { id: 15, title: "Product Development Strategy for Biotech Startup", price: "$14,000", duration: "8 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop" },
  { id: 16, title: "Clinical Evaluation Report for CE Marking", price: "$9,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" },
  { id: 17, title: "Natural Language Processing for Medical Records", price: "$12,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" },
  { id: 18, title: "Formulation Development for Sustained Release Tablet", price: "$10,500", duration: "2 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop" },
];

export function SuccessStories() {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 3;
  const totalPages = Math.ceil(successStories.length / cardsPerPage);
  
  const displayedStories = successStories.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Learn from our success stories</h2>
          <p className="text-lg text-gray-600">
            Discover how our experts have helped clients achieve their goals across various industries
          </p>
        </div>

        {/* Success Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayedStories.map((story) => (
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

        {/* Pagination Controls */}
        <div className="flex items-center justify-between">
          <Link
            href="/success-stories"
            className="text-sm text-gray-700 hover:text-indigo-600 hover:underline transition-colors"
          >
            View all success stories →
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {currentPage + 1} / {totalPages}
            </span>
            <div className="flex gap-3">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 0}
                className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages - 1}
                className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
