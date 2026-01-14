import React from 'react';

/**
 * BusinessFeatures Component
 * Clones the two-column feature section with a dark box titled "One-stop shop for trusted experts" 
 * and a light box titled "Build remote teams you can access anytime, anywhere".
 */
export default function BusinessFeatures() {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-4 max-w-[1140px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          
          {/* Dark Teal Feature Box */}
          <div 
            className="flex flex-col justify-between p-[40px] md:p-[50px] min-h-[350px]"
            style={{ backgroundColor: '#2d5d67', borderRadius: '4px' }}
          >
            <div>
              <h3 
                className="text-white text-[24px] md:text-[28px] font-normal leading-[1.2] mb-[20px] tracking-[-0.02em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                One-stop shop for trusted experts
              </h3>
              <p 
                className="text-white/90 text-[14px] leading-[1.6] max-w-[400px] mb-[30px]"
              >
                Consult trusted, verified experts with deep industry and research experience across disciplines. Talk to them before starting the project.
              </p>
            </div>
            
            <div className="mt-auto">
              <a 
                href="/find-an-expert"
                className="inline-block bg-white text-[#2d5d67] font-semibold text-[14px] px-[24px] py-[12px] border border-transparent btn-transition rounded-[4px] hover:bg-white/90"
              >
                Find an expert
              </a>
            </div>
          </div>

          {/* Light Gray Feature Box */}
          <div 
            className="flex flex-col p-[40px] md:p-[50px] min-h-[350px]"
            style={{ backgroundColor: '#f5f7f5', borderRadius: '4px' }}
          >
            <h3 
              className="text-[#1e3741] text-[24px] md:text-[28px] font-normal leading-[1.2] mb-[20px] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Build remote teams you can access anytime, anywhere
            </h3>
            <p 
              className="text-[#4b5563] text-[14px] leading-[1.6] max-w-[400px]"
            >
              Find experts for short term projects without having to invest in expensive agencies or full time staff. No minimum fee or commitment required.
            </p>
            
            {/* The right box doesn't have a button in the specific screenshot provided for this section, 
                just descriptive text as per the HTML structure and visual reference. */}
          </div>

        </div>
      </div>
    </section>
  );
}