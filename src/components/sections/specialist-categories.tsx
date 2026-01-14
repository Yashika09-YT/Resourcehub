import React, { useState } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

interface Specialist {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  experience: string;
  rating: number;
}

interface Category {
  id: string;
  title: string;
  specialist: Specialist;
}

const specialistData: Category[] = [
  {
    id: 'medical-writing',
    title: 'Medical writing',
    specialist: {
      id: 'catarina-c',
      name: 'Catarina C.',
      title: 'Freelance medical writer',
      bio: 'Previously Researcher at Yale Cardiovascular Research Centre',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: '15+ years of experience in medical communications',
      rating: 5,
    },
  },
  {
    id: 'data-science',
    title: 'Data science',
    specialist: {
      id: 'ahmed-e',
      name: 'Dr. Ahmed E.',
      title: 'Biologist and bioinformatician',
      bio: 'Probability & Statistics Expert, 6+ years of teaching experience',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg', // Fallback as per rules
      experience: 'Experienced in qualitative research & data analysis',
      rating: 5,
    },
  },
  {
    id: 'regulatory-affairs',
    title: 'Regulatory affairs',
    specialist: {
      id: 'regulatory-1',
      name: 'Dr. Morgana M.',
      title: 'Biomedical scientist',
      bio: 'Experienced MDR consultant and CER writer',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: '28+ years of in medical device hardware and software development',
      rating: 5,
    },
  },
  {
    id: 'scientific-consulting',
    title: 'Scientific consulting',
    specialist: {
      id: 'consult-1',
      name: 'Dr. Arianna F.',
      title: 'Freelance science writer',
      bio: '13+ years of experience in research and writing',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: 'Expertise: Cardiology, Neurology, Oncology, Molecular Biology',
      rating: 5,
    },
  },
  {
    id: 'scientific-writing',
    title: 'Scientific writing',
    specialist: {
      id: 'write-1',
      name: 'Dr. Ahmed E.',
      title: 'Biologist and bioinformatician',
      bio: '11+ years of experience in pharma, clinical & regulatory writing',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: 'Extensive experience in regulatory writing & CMC applications',
      rating: 5,
    },
  },
  {
    id: 'product-formulation',
    title: 'Product formulation',
    specialist: {
      id: 'formulation-1',
      name: 'Dr. Bryan L.',
      title: 'Food scientist',
      bio: 'Expert in all-natural formulations & FDA guidelines',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: 'Green Chemistry Advocate, Cofounder of a Skincare Company',
      rating: 5,
    },
  },
  {
    id: 'product-development',
    title: 'Product development',
    specialist: {
      id: 'dev-1',
      name: 'Dr. Arianna F.',
      title: 'Freelance science writer',
      bio: '15+ years of experience in clinical research',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: 'Has worked for NHS, J&J, and more',
      rating: 5,
    },
  },
  {
    id: 'statistical-analysis',
    title: 'Statistical analysis',
    specialist: {
      id: 'stats-1',
      name: 'Dr. Ahmed E.',
      title: 'Biologist and bioinformatician',
      bio: 'Probability & Statistics Expert, 6+ years of teaching experience',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: 'Experienced in qualitative research & data analysis',
      rating: 5,
    },
  },
  {
    id: 'literature-search',
    title: 'Literature search',
    specialist: {
      id: 'search-1',
      name: 'Catarina C.',
      title: 'Freelance medical writer',
      bio: 'Previously Researcher at Yale Cardiovascular Research Centre',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/icons/Catarina-Carrao-07-04-2022-33.jpg',
      experience: '15+ years of experience in medical communications',
      rating: 5,
    },
  },
];

export default function SpecialistCategories() {
  const [activeCategoryId, setActiveCategoryId] = useState(specialistData[0].id);

  const activeCategory = specialistData.find((cat) => cat.id === activeCategoryId) || specialistData[0];
  const expert = activeCategory.specialist;

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-4 max-w-[1170px]">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 lg:gap-24">
          {/* Left Vertical List */}
          <div className="w-full md:w-[320px] shrink-0">
            <ul className="flex flex-col space-y-1">
              {specialistData.map((category) => (
                <li key={category.id}>
                  <button
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`w-full text-left py-2.5 px-0 text-[18px] transition-colors duration-200 font-medium ${
                      activeCategoryId === category.id
                        ? 'text-[#1D353F] font-semibold'
                        : 'text-[#555555] hover:text-[#2D5D67]'
                    }`}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Display Area */}
          <div className="flex-1 w-full">
            <div className="flex flex-col space-y-12">
              <h2 className="text-[36px] md:text-[40px] leading-[1.2] text-[#1D353F] font-semibold max-w-[500px]">
                Work with top PhD-qualified {activeCategory.title.toLowerCase()}s.
              </h2>

              <div className="flex flex-col sm:flex-row items-start gap-6 pt-4">
                <div className="relative w-[120px] h-[120px] shrink-0">
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    width={120}
                    height={120}
                    className="rounded-full object-cover grayscale"
                  />
                </div>

                <div className="flex-1 space-y-2">
                  <h3 className="text-[20px] text-[#1D353F] font-semibold">
                    {expert.name}
                  </h3>
                  <div className="flex flex-col space-y-1">
                    <p className="text-[16px] text-[#1D353F] font-medium">
                      {expert.title}
                    </p>
                    <p className="text-[14px] text-[#555555] leading-relaxed">
                      {expert.bio}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-0.5 pt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#1D353F] text-[#1D353F]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}