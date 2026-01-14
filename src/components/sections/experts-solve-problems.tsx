"use client";

import { useState } from "react";
import { FileText, Beaker, ClipboardCheck, Star } from "lucide-react";
import Image from "next/image";

const industries = ["Biotech", "Medical Devices", "Pharma", "Education", "Publishers", "Cosmetics"];

const industryContent = {
  Biotech: {
    description: "Connect with experienced biotech consultants to advance your research and development. Our experts can help with protein engineering, cell culture optimization, bioprocess development, and regulatory compliance.",
    features: ["Protein Engineering", "Cell Culture", "Bioprocess Development"],
  },
  "Medical Devices": {
    description: "Work with medical device specialists to bring your innovation to market. Our experts assist with device design, clinical trials, FDA submissions, quality management systems, and regulatory strategy.",
    features: ["Device Design", "Clinical Trials", "FDA Submissions"],
  },
  Pharma: {
    description: "Consult highly experienced consultants to formulate a safe, effective and compliant product and take it to market. Our pharma industry experts can help with clinical and regulatory affairs, writing protocols, analytical troubleshooting, IRB submissions and more.",
    features: ["Clinical Trial Design", "Formulation & Development", "Regulatory Writing"],
  },
  Education: {
    description: "Partner with education experts to enhance learning outcomes and curriculum development. Our specialists can help with instructional design, assessment strategies, educational technology integration, and accreditation support.",
    features: ["Curriculum Design", "Assessment Strategy", "EdTech Integration"],
  },
  Publishers: {
    description: "Collaborate with publishing professionals to create high-quality content and streamline your publishing process. Our experts assist with manuscript editing, peer review management, content strategy, and digital publishing.",
    features: ["Manuscript Editing", "Peer Review", "Content Strategy"],
  },
  Cosmetics: {
    description: "Engage with cosmetic science experts to develop safe and effective products. Our specialists can help with formulation development, stability testing, regulatory compliance, and claims substantiation.",
    features: ["Formulation Development", "Stability Testing", "Regulatory Compliance"],
  },
};

const expertsByIndustry = {
  Biotech: [
    { id: 1, name: "Dr. Sarah Chen", role: "Bioprocess Engineer", rating: 4.9, country: "USA", rate: "$150/hr", experience: "15+ years in upstream bioprocessing and cell line development", image: "https://i.pravatar.cc/400?img=45" },
    { id: 2, name: "Dr. Michael Roberts", role: "Protein Scientist", rating: 5.0, country: "UK", rate: "$180/hr", experience: "Expert in protein purification and characterization", image: "https://i.pravatar.cc/400?img=12" },
    { id: 3, name: "Dr. Lisa Wang", role: "Regulatory Affairs Specialist", rating: 4.8, country: "Canada", rate: "$140/hr", experience: "Regulatory submissions for biologics and biosimilars", image: "https://i.pravatar.cc/400?img=47" },
  ],
  "Medical Devices": [
    { id: 4, name: "Dr. James Anderson", role: "Medical Device Consultant", rating: 4.9, country: "USA", rate: "$160/hr", experience: "FDA 510(k) and PMA submissions specialist", image: "https://i.pravatar.cc/400?img=13" },
    { id: 5, name: "Dr. Emily Martinez", role: "Clinical Research Associate", rating: 5.0, country: "Spain", rate: "$130/hr", experience: "Clinical trial design and execution for medical devices", image: "https://i.pravatar.cc/400?img=48" },
    { id: 6, name: "Dr. Robert Kim", role: "Quality Systems Expert", rating: 4.7, country: "South Korea", rate: "$145/hr", experience: "ISO 13485 and quality management systems", image: "https://i.pravatar.cc/400?img=33" },
  ],
  Pharma: [
    { id: 7, name: "Dr. Jennifer Thompson", role: "Clinical Development Lead", rating: 5.0, country: "USA", rate: "$175/hr", experience: "Phase I-IV clinical trial design and regulatory strategy", image: "https://i.pravatar.cc/400?img=43" },
    { id: 8, name: "Dr. David Brown", role: "Formulation Scientist", rating: 4.9, country: "Germany", rate: "$155/hr", experience: "Small molecule and biologics formulation development", image: "https://i.pravatar.cc/400?img=14" },
    { id: 9, name: "Dr. Maria Garcia", role: "Regulatory Writer", rating: 4.8, country: "USA", rate: "$120/hr", experience: "IND, NDA, and BLA regulatory submissions", image: "https://i.pravatar.cc/400?img=32" },
  ],
  Education: [
    { id: 10, name: "Dr. Patricia Wilson", role: "Instructional Designer", rating: 4.9, country: "USA", rate: "$110/hr", experience: "Curriculum development for higher education", image: "https://i.pravatar.cc/400?img=49" },
    { id: 11, name: "Dr. Thomas Lee", role: "Education Technology Specialist", rating: 5.0, country: "Singapore", rate: "$125/hr", experience: "Learning management systems and digital pedagogy", image: "https://i.pravatar.cc/400?img=59" },
    { id: 12, name: "Dr. Rachel Green", role: "Assessment Expert", rating: 4.8, country: "Australia", rate: "$115/hr", experience: "Educational assessment and accreditation", image: "https://i.pravatar.cc/400?img=44" },
  ],
  Publishers: [
    { id: 13, name: "Dr. Steven Clark", role: "Scientific Editor", rating: 5.0, country: "UK", rate: "$100/hr", experience: "Manuscript editing for top-tier journals", image: "https://i.pravatar.cc/400?img=52" },
    { id: 14, name: "Dr. Amanda White", role: "Peer Review Manager", rating: 4.9, country: "USA", rate: "$95/hr", experience: "Managing peer review processes for academic publishers", image: "https://i.pravatar.cc/400?img=41" },
    { id: 15, name: "Dr. Christopher Hall", role: "Content Strategist", rating: 4.7, country: "Canada", rate: "$105/hr", experience: "Digital publishing and content strategy", image: "https://i.pravatar.cc/400?img=56" },
  ],
  Cosmetics: [
    { id: 16, name: "Dr. Nicole Adams", role: "Cosmetic Chemist", rating: 4.9, country: "France", rate: "$135/hr", experience: "Skincare and color cosmetics formulation", image: "https://i.pravatar.cc/400?img=29" },
    { id: 17, name: "Dr. Daniel Turner", role: "Regulatory Affairs Specialist", rating: 5.0, country: "USA", rate: "$140/hr", experience: "FDA and EU cosmetics regulatory compliance", image: "https://i.pravatar.cc/400?img=68" },
    { id: 18, name: "Dr. Sophie Martin", role: "Product Development Scientist", rating: 4.8, country: "Switzerland", rate: "$150/hr", experience: "Natural and organic cosmetics development", image: "https://i.pravatar.cc/400?img=17" },
  ],
};

export function ExpertsSolveProblems() {
  const [activeIndustry, setActiveIndustry] = useState("Pharma");

  const content = industryContent[activeIndustry as keyof typeof industryContent];
  const experts = expertsByIndustry[activeIndustry as keyof typeof expertsByIndustry];

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-center flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Our experts solve problems</h2>
            <p className="text-lg text-gray-600">Across six major industries</p>
          </div>
          <a
            href="/experts"
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium whitespace-nowrap"
          >
            View All Experts
          </a>
        </div>

        {/* Industry Tabs */}
        <div className="flex gap-8 mb-12 border-b border-gray-200 overflow-x-auto">
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setActiveIndustry(industry)}
              className={`pb-4 px-2 whitespace-nowrap text-sm font-medium transition-all ${
                activeIndustry === industry
                  ? "text-[#1f6f78] border-b-2 border-[#1f6f78]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {industry}
            </button>
          ))}
        </div>

        {/* Industry Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left: Description */}
          <div>
            <p className="text-gray-700 leading-relaxed">{content.description}</p>
          </div>

          {/* Right: Feature Cards */}
          <div className="grid grid-cols-1 gap-3">
            {content.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                  {index === 0 && <FileText className="w-4 h-4 text-white" />}
                  {index === 1 && <Beaker className="w-4 h-4 text-white" />}
                  {index === 2 && <ClipboardCheck className="w-4 h-4 text-white" />}
                </div>
                <span className="text-gray-900 font-medium text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    width={64}
                    height={64}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{expert.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{expert.role}</p>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-900">{expert.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {expert.country} | {expert.rate}
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4">{expert.experience}</p>
              <a
                href={`/experts/${expert.id}`}
                className="block w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium text-center"
              >
                View Profile
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
