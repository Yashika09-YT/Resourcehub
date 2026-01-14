import React from 'react';
import Image from 'next/image';
import { Star, ArrowRight } from 'lucide-react';

/**
 * ProblemSolvers Section
 * 
 * Clones the "Our experts solve problems" section with industry sub-tabs,
 * service cards, and expert profile cards for Biotech.
 */
export default function ProblemSolvers() {
  const industries = [
    { name: 'Biotech', active: true },
    { name: 'Medical Devices', active: false },
    { name: 'Pharma', active: false },
    { name: 'Education', active: false },
    { name: 'Publishers', active: false },
    { name: 'Cosmetics', active: false },
  ];

  const services = [
    {
      title: 'Drug discovery and research',
      icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-drug-07-04-2022-20.svg',
    },
    {
      title: 'Biostatistics and data support',
      icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-biostatistics-07-04-2022-21.svg',
    },
    {
      title: 'Contract scientific writing',
      icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/ic-biotech-contract-07-04-2022-22.svg',
    },
  ];

  const experts = [
    {
      name: 'Natasha B.',
      role: 'Freelance science writer and editor',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Natasha-Beeton-07-04-2022-9.jpg',
      rating: 5,
      location: 'South Africa',
      rate: 'USD 55',
      experience: '13+ years of experience in research and writing',
    },
    {
      name: 'Paolo E.',
      role: 'Freelance clinical statistician',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Paolo-Eusebi-07-04-2022-10.jpg',
      rating: 4,
      location: 'Italy',
      rate: 'USD 50',
      experience: '15+ years of experience in clinical research',
    },
    {
      name: 'Khoa N.',
      role: 'Biotech startup strategy consultant',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Khoa-Nguyen-07-04-2022-11.jpg',
      rating: 5,
      location: 'United States',
      rate: 'USD 200',
      experience: '13+ years of experience in research & entrepreneurship',
    },
  ];

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1140px] px-4">
        {/* Header */}
        <div className="mb-10 text-left">
          <h2 className="text-[36px] font-normal leading-[1.2] tracking-[-0.02em] text-[#1E3741] mb-2">
            Our experts solve problems
          </h2>
          <p className="text-[14px] text-[#757575] font-normal">
            Across six major industries
          </p>
        </div>

        {/* Industry Navigation */}
        <div className="flex flex-wrap gap-x-12 gap-y-4 mb-10 border-b border-[#e5e5e5] pb-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {industries.map((industry) => (
            <button
              key={industry.name}
              className={`text-[14px] font-medium transition-colors pb-2 -mb-[9px] border-b-2 ${
                industry.active
                  ? 'text-[#2D5D67] border-[#2D5D67]'
                  : 'text-[#555555] border-transparent hover:text-[#2D5D67]'
              }`}
            >
              {industry.name}
            </button>
          ))}
        </div>

        {/* Industry Description & Service Icons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-[14px] leading-[1.6] text-[#4b5563]">
              Consult experts with research and industry experience in biologics, CRISPR, gene therapies, DNA sequencing, and more. Our experts have experience in both academia and large biopharma companies, and can provide research, analytical and writing support.
            </p>
          </div>
          <div className="lg:col-span-6 flex gap-4 overflow-x-auto sm:overflow-visible pb-4 sm:pb-0">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-4 bg-[#f5f7f5] rounded-[4px] min-w-[140px] flex-1 text-center"
              >
                <div className="mb-3 w-10 h-10 relative">
                  <Image
                    src={service.icon}
                    alt={service.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-[12px] font-semibold text-[#1E3741] leading-tight">
                  {service.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mb-8">
          {experts.map((expert, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-[4px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="relative w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#1E3741] leading-tight mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-[13px] text-[#4b5563] leading-tight mb-2">
                    {expert.role}
                  </p>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < expert.rating ? "fill-[#6CB4A1] text-[#6CB4A1]" : "text-[#D1D5DB]"}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-4 space-y-1">
                <div className="text-[13px] text-[#4b5563]">
                  <span className="font-semibold">{expert.location}</span> | <span className="font-semibold">{expert.rate}</span>
                </div>
                <p className="text-[13px] text-[#4b5563] leading-snug">
                  {expert.experience}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="#"
                  className="inline-block px-5 py-2 border border-[#2D5D67] text-[#2D5D67] text-[13px] font-semibold rounded-[4px] hover:bg-[#2D5D67] hover:text-white transition-colors"
                >
                  View Profile
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Network Link */}
        <div className="mt-8 text-left">
          <a
            href="#"
            className="inline-flex items-center text-[14px] font-semibold text-[#1E3741] hover:text-[#2D5D67] transition-colors border-b-2 border-[#2D5D67] pb-1 group"
          >
            View our network of experts
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}