import React from 'react';

/**
 * CtaFinal Component
 * 
 * This component clones the final call-to-action section of the Kolabtree website.
 * It features the headline "Ready to work with the best?" and dual buttons for
 * service requests and expert registration.
 * 
 * Theme: light
 * Styles are derived from computed styles and the global theme.
 */

const CtaFinal: React.FC = () => {
  return (
    <section className="bg-white py-[80px] w-full border-t border-[#E6E6E6]">
      <div className="container mx-auto px-4 max-w-[1170px]">
        <div className="flex flex-col items-center text-center">
          {/* Headline */}
          <h2 className="text-[#1D353F] text-[36px] md:text-[42px] font-semibold leading-[1.2] mb-12">
            Ready to work <br className="md:hidden" />
            with the <span className="text-[#2D5D67]">best?</span>
          </h2>

          {/* Action Buttons Container */}
          {/* Note: In the screenshots, these buttons appear right above the black footer area */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
              <a
                href="/auth?role=client"
                className="w-full sm:w-[200px] h-[50px] flex items-center justify-center bg-[#2D5D67] text-white text-[16px] font-medium rounded-[4px] hover:bg-[#234a52] transition-colors duration-200 shadow-sm"
              >
                Hire a Researcher
              </a>
              <a
                href="/auth?role=freelancer"
                className="w-full sm:w-[200px] h-[50px] flex items-center justify-center bg-white text-[#1D353F] border border-[#E6E6E6] text-[16px] font-medium rounded-[4px] hover:bg-[#F4F7F6] transition-colors duration-200 shadow-sm"
              >
                Join as a Researcher
              </a>
            </div>
        </div>
      </div>

      {/* Background flourish element - as seen in the screenshot background (subtle light teal shape) */}
      <div className="absolute right-0 bottom-0 -z-10 opacity-30 select-none pointer-events-none">
        <svg
          width="400"
          height="400"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M400 400C400 179.086 220.914 0 0 0V400H400Z"
            fill="#F4F7F6"
          />
        </svg>
      </div>
      
      {/* Decorative dot/icon seen on the left edge in one screenshot */}
      <div className="hidden lg:block absolute left-8 bottom-24">
        <div className="w-10 h-10 rounded-full bg-[#2D5D67] flex items-center justify-center text-white shadow-md">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default CtaFinal;