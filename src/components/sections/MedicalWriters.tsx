import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const serviceCategories = [
  { name: 'Medical writing', active: true },
  { name: 'Data science', active: false },
  { name: 'Regulatory affairs', active: false },
  { name: 'Scientific consulting', active: false },
  { name: 'Scientific writing', active: false },
  { name: 'Product formulation', active: false },
  { name: 'Product development', active: false },
  { name: 'Statistical analysis', active: false },
  { name: 'Literature search', active: false },
];

const MedicalWriters = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1140px] px-[15px]">
        <div className="flex flex-col md:flex-row gap-[30px] items-start">
          {/* Left Sidebar: Service Categories */}
          <div className="w-full md:w-[30%] border-r border-transparent">
            <ul className="space-y-[15px]">
              {serviceCategories.map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className={`block text-[18px] leading-[1.4] transition-colors duration-300 ${
                      service.active
                        ? 'text-[#2D5D67] font-semibold'
                        : 'text-[#1E3741] hover:text-[#2D5D67]'
                    }`}
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Content: Highlighted Expert */}
          <div className="w-full md:w-[70%] pt-4 md:pt-0">
            <h2 className="text-[36px] font-normal text-[#1E3741] mb-[40px] leading-[1.2] max-w-[500px]">
              Work with top PhD-qualified medical writers.
            </h2>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-[20px]">
              <div className="relative w-[80px] h-[80px] flex-shrink-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/NewHP_FL_Catarina_Carrao_Desktop-26.jpg"
                  alt="Catarina C. - Medical Writer"
                  width={80}
                  height={80}
                  className="rounded-full object-cover"
                />
              </div>
              
              <div className="flex flex-col text-center sm:text-left">
                <h3 className="text-[16px] font-bold text-[#1E3741] mb-[4px]">
                  Catarina C.
                </h3>
                <p className="text-[14px] text-[#4b5563] mb-[4px] leading-[1.4]">
                  Freelance medical writer
                </p>
                <p className="text-[12px] text-[#6b7280] mb-[8px] leading-[1.4]">
                  Previously Researcher at Yale Cardiovascular Research Centre
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-[2px]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-[#6CB4A1] text-[#6CB4A1]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicalWriters;