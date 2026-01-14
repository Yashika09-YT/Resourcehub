import React from 'react';

const MetricsBar = () => {
  const metrics = [
    { text: "Vendor Partner for NASA's NOIS vehicle" },
    { text: "20,000+ scientists & experts" },
    { text: "Trusted by 3,200 businesses" },
    { text: "20,000+ projects posted" },
  ];

  return (
    <section 
      className="w-full bg-[#2D5D67] text-white overflow-hidden py-[12px] md:py-[15px]" 
      style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
    >
      <div className="container mx-auto max-w-[1170px] px-4 md:px-0">
        <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4 md:gap-0">
          {/* First metric usually has slightly different context/styling or is part of a longer list */}
          <div className="hidden lg:block text-[14px] font-medium leading-[1.4] opacity-90">
            Pfizer, Moderna, Biogen and others
          </div>
          
          {metrics.map((metric, index) => (
            <React.Fragment key={index}>
              {/* Divider for desktop view, hidden on mobile */}
              {index === 0 && (
                 <div className="hidden lg:block w-[1px] h-[20px] bg-white/20 mx-4"></div>
              )}
              
              <div className="flex items-center">
                <span className="text-[14px] md:text-[15px] font-medium tracking-wide">
                  {metric.text}
                </span>
              </div>

              {/* Responsive spacers/dividers between items */}
              {index < metrics.length - 1 && (
                <div className="hidden md:block w-[1px] h-[16px] bg-white/20 mx-2 lg:mx-4"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsBar;