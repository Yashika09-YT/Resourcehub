"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowLeft, Search } from "lucide-react";

const allExperts = [
  { id: 1, name: "Dr. Sarah Chen", role: "Bioprocess Engineer", industry: "Biotech", rating: 4.9, country: "USA", rate: "$150/hr", experience: "15+ years in upstream bioprocessing and cell line development", image: "https://i.pravatar.cc/400?img=45" },
  { id: 2, name: "Dr. Michael Roberts", role: "Protein Scientist", industry: "Biotech", rating: 5.0, country: "UK", rate: "$180/hr", experience: "Expert in protein purification and characterization", image: "https://i.pravatar.cc/400?img=12" },
  { id: 3, name: "Dr. Lisa Wang", role: "Regulatory Affairs Specialist", industry: "Biotech", rating: 4.8, country: "Canada", rate: "$140/hr", experience: "Regulatory submissions for biologics and biosimilars", image: "https://i.pravatar.cc/400?img=47" },
  { id: 4, name: "Dr. James Anderson", role: "Medical Device Consultant", industry: "Medical Devices", rating: 4.9, country: "USA", rate: "$160/hr", experience: "FDA 510(k) and PMA submissions specialist", image: "https://i.pravatar.cc/400?img=13" },
  { id: 5, name: "Dr. Emily Martinez", role: "Clinical Research Associate", industry: "Medical Devices", rating: 5.0, country: "Spain", rate: "$130/hr", experience: "Clinical trial design and execution for medical devices", image: "https://i.pravatar.cc/400?img=48" },
  { id: 6, name: "Dr. Robert Kim", role: "Quality Systems Expert", industry: "Medical Devices", rating: 4.7, country: "South Korea", rate: "$145/hr", experience: "ISO 13485 and quality management systems", image: "https://i.pravatar.cc/400?img=33" },
  { id: 7, name: "Dr. Jennifer Thompson", role: "Clinical Development Lead", industry: "Pharma", rating: 5.0, country: "USA", rate: "$175/hr", experience: "Phase I-IV clinical trial design and regulatory strategy", image: "https://i.pravatar.cc/400?img=43" },
  { id: 8, name: "Dr. David Brown", role: "Formulation Scientist", industry: "Pharma", rating: 4.9, country: "Germany", rate: "$155/hr", experience: "Small molecule and biologics formulation development", image: "https://i.pravatar.cc/400?img=14" },
  { id: 9, name: "Dr. Maria Garcia", role: "Regulatory Writer", industry: "Pharma", rating: 4.8, country: "USA", rate: "$120/hr", experience: "IND, NDA, and BLA regulatory submissions", image: "https://i.pravatar.cc/400?img=32" },
  { id: 10, name: "Dr. Patricia Wilson", role: "Instructional Designer", industry: "Education", rating: 4.9, country: "USA", rate: "$110/hr", experience: "Curriculum development for higher education", image: "https://i.pravatar.cc/400?img=49" },
  { id: 11, name: "Dr. Thomas Lee", role: "Education Technology Specialist", industry: "Education", rating: 5.0, country: "Singapore", rate: "$125/hr", experience: "Learning management systems and digital pedagogy", image: "https://i.pravatar.cc/400?img=59" },
  { id: 12, name: "Dr. Rachel Green", role: "Assessment Expert", industry: "Education", rating: 4.8, country: "Australia", rate: "$115/hr", experience: "Educational assessment and accreditation", image: "https://i.pravatar.cc/400?img=44" },
  { id: 13, name: "Dr. Steven Clark", role: "Scientific Editor", industry: "Publishers", rating: 5.0, country: "UK", rate: "$100/hr", experience: "Manuscript editing for top-tier journals", image: "https://i.pravatar.cc/400?img=52" },
  { id: 14, name: "Dr. Amanda White", role: "Peer Review Manager", industry: "Publishers", rating: 4.9, country: "USA", rate: "$95/hr", experience: "Managing peer review processes for academic publishers", image: "https://i.pravatar.cc/400?img=41" },
  { id: 15, name: "Dr. Christopher Hall", role: "Content Strategist", industry: "Publishers", rating: 4.7, country: "Canada", rate: "$105/hr", experience: "Digital publishing and content strategy", image: "https://i.pravatar.cc/400?img=56" },
  { id: 16, name: "Dr. Nicole Adams", role: "Cosmetic Chemist", industry: "Cosmetics", rating: 4.9, country: "France", rate: "$135/hr", experience: "Skincare and color cosmetics formulation", image: "https://i.pravatar.cc/400?img=29" },
  { id: 17, name: "Dr. Daniel Turner", role: "Regulatory Affairs Specialist", industry: "Cosmetics", rating: 5.0, country: "USA", rate: "$140/hr", experience: "FDA and EU cosmetics regulatory compliance", image: "https://i.pravatar.cc/400?img=68" },
  { id: 18, name: "Dr. Sophie Martin", role: "Product Development Scientist", industry: "Cosmetics", rating: 4.8, country: "Switzerland", rate: "$150/hr", experience: "Natural and organic cosmetics development", image: "https://i.pravatar.cc/400?img=17" },
];

const industries = ["All Industries", "Biotech", "Medical Devices", "Pharma", "Education", "Publishers", "Cosmetics"];

export default function ExpertsPage() {
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExperts = allExperts.filter((expert) => {
    const matchesIndustry = selectedIndustry === "All Industries" || expert.industry === selectedIndustry;
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expert.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find an Expert</h1>
          <p className="text-gray-600">Browse our network of qualified professionals</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Filters</h2>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search experts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Industry Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              {/* Results Count */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-medium text-gray-900">{filteredExperts.length}</span> experts
                </p>
              </div>
            </div>
          </div>

          {/* Expert Cards Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredExperts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col items-center text-center mb-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-3">
                      <Image
                        src={expert.image}
                        alt={expert.name}
                        width={96}
                        height={96}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{expert.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{expert.role}</p>
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium mb-3">
                      {expert.industry}
                    </span>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-900">{expert.rating}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">
                      {expert.country} | {expert.rate}
                    </p>
                  </div>
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{expert.experience}</p>
                  <Link
                    href={`/experts/${expert.id}`}
                    className="block w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium text-center"
                  >
                    View Profile
                  </Link>
                </div>
              ))}
            </div>

            {filteredExperts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No experts found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
