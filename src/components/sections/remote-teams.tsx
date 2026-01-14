import React from 'react';

/**
 * RemoteTeamsSection Component
 * 
 * Clones the two-column informational section from Kolabtree.
 * Specifically handles "One-stop shop for trusted experts" and 
 * "Build remote teams you can access anytime, anywhere".
 */
export default function RemoteTeamsSection() {
  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto px-4 max-w-[1170px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          
          {/* Left Card: One-stop shop */}
          <div className="bg-[#2D5D67] rounded-[4px] p-[40px] flex flex-col justify-between min-h-[300px]">
            <div>
              <h3 className="text-white text-[24px] font-semibold leading-[1.2] mb-[20px] font-display">
                One-stop shop for trusted experts
              </h3>
              <p className="text-[#F4F7F6] text-[16px] leading-[1.5] opacity-90 mb-[30px] font-sans">
                Consult trusted, verified experts with deep industry and research experience across disciplines. Talk to them before starting the project.
              </p>
            </div>
            <div>
              <a 
                href="/search-experts" 
                className="inline-block bg-white text-[#2D5D67] text-[16px] font-medium py-[12px] px-[24px] rounded-[4px] hover:bg-[#f8f9fa] transition-colors duration-200"
              >
                Find an expert
              </a>
            </div>
          </div>

          {/* Right Card: Build remote teams */}
          <div className="bg-[#F4F7F6] rounded-[4px] p-[40px] flex flex-col justify-start min-h-[300px]">
            <div>
              <h3 className="text-[#1D353F] text-[24px] font-semibold leading-[1.2] mb-[20px] font-display">
                Build remote teams you can access anytime, anywhere
              </h3>
              <p className="text-[#555555] text-[16px] leading-[1.5] font-sans">
                Find experts for short term projects without having to invest in expensive agencies or full time staff. No minimum fee or commitment required.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}