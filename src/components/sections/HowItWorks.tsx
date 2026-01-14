import React from 'react';
import { ArrowRight, ShieldCheck, Lock, Shield } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section className="bg-[#2D5D67] py-[80px] text-white font-sans">
      <div className="container mx-auto max-w-[1140px] px-[15px]">
        {/* Main Title */}
        <h2 className="text-[36px] font-normal leading-[1.2] mb-[60px] text-white">
          How It Works
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] mb-[60px]">
          {/* Step 1 */}
          <div className="flex items-start gap-[20px]">
            <div className="flex-shrink-0 w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center border-[2px] border-white">
              <span className="text-[#2D5D67] text-[18px] font-bold">1</span>
            </div>
            <div>
              <h4 className="text-[18px] font-bold mb-[10px] text-white">Post Project</h4>
              <p className="text-[14px] leading-[1.6] text-white/90">
                Create a public or private project and receive quotes from Kolabtree.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-[20px]">
            <div className="flex-shrink-0 w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center border-[2px] border-white">
              <span className="text-[#2D5D67] text-[18px] font-bold">2</span>
            </div>
            <div>
              <h4 className="text-[18px] font-bold mb-[10px] text-white">Collaborate</h4>
              <p className="text-[14px] leading-[1.6] text-white/90">
                Work with an expert best suited to your requirements.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-[20px]">
            <div className="flex-shrink-0 w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center border-[2px] border-white">
              <span className="text-[#2D5D67] text-[18px] font-bold">3</span>
            </div>
            <div>
              <h4 className="text-[18px] font-bold mb-[10px] text-white">Satisfaction</h4>
              <p className="text-[14px] leading-[1.6] text-white/90">
                Approve the work only when your project is satisfactorily concluded.
              </p>
            </div>
          </div>
        </div>

        {/* Action Link */}
        <div className="mb-[60px]">
          <a
            href="#"
            className="inline-flex items-center gap-[8px] text-[16px] font-medium border-b border-white pb-[2px] hover:opacity-80 transition-opacity"
          >
            Request a Service <ArrowRight size={18} />
          </a>
        </div>

        {/* Trust Badges Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[25px]">
          {/* Confidentiality */}
          <div className="bg-white rounded-[4px] p-[25px] flex flex-col min-h-[160px] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <div className="w-[32px] h-[32px] bg-[#EBF2F3] rounded-[4px] flex items-center justify-center mb-[15px]">
              <ShieldCheck size={18} className="text-[#2D5D67]" />
            </div>
            <h4 className="text-[16px] font-bold text-[#1E3741] mb-[8px]">Confidentiality</h4>
            <p className="text-[13px] leading-[1.5] text-[#4B5563]">
              We have got you covered through our NDAs with the experts.
            </p>
          </div>

          {/* Privacy */}
          <div className="bg-white rounded-[4px] p-[25px] flex flex-col min-h-[160px] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <div className="w-[32px] h-[32px] bg-[#EBF2F3] rounded-[4px] flex items-center justify-center mb-[15px]">
              <Lock size={18} className="text-[#2D5D67]" />
            </div>
            <h4 className="text-[16px] font-bold text-[#1E3741] mb-[8px]">Privacy</h4>
            <p className="text-[13px] leading-[1.5] text-[#4B5563]">
              Exchanges messages, files and documents within secure workspaces.
            </p>
          </div>

          {/* Security */}
          <div className="bg-white rounded-[4px] p-[25px] flex flex-col min-h-[160px] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <div className="w-[32px] h-[32px] bg-[#EBF2F3] rounded-[4px] flex items-center justify-center mb-[15px]">
              <Shield size={18} className="text-[#2D5D67]" />
            </div>
            <h4 className="text-[16px] font-bold text-[#1E3741] mb-[8px]">Security</h4>
            <p className="text-[13px] leading-[1.5] text-[#4B5563]">
              Approve the deliverables only if our quality meets your expectations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;