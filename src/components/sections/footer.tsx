import React from 'react';
import Image from 'next/image';

const Footer = () => {
  const currentYear = 2026;

  const expertByServiceLinks = [
    { label: "For Small Businesses", href: "#" },
    { label: "Data Scientists & Analytics", href: "#" },
    { label: "Scientific Consulting", href: "#" },
    { label: "Statistical Review", href: "#" },
    { label: "Food Science", href: "#" },
    { label: "Medical Writing", href: "#" },
    { label: "Clinical Research Consulting", href: "#" },
    { label: "Clinical Evaluation Report Writing", href: "#" },
    { label: "EU MDR Consulting", href: "#" },
    { label: "Scientific Writing", href: "#" },
    { label: "Secondary Research", href: "#" },
    { label: "Literature Search", href: "#" },
    { label: "Scientific Editing", href: "#" },
    { label: "Medical Device Consulting", href: "#" },
    { label: "Healthcare", href: "#" },
    { label: "Medical Research", href: "#" },
  ];

  const expertBySubjectLinks = [
    { label: "Medical Devices", href: "#" },
    { label: "Scientific Proofreading & Editing", href: "#" },
    { label: "Science Communication", href: "#" },
    { label: "Biotechnology and Bioengineering", href: "#" },
    { label: "Genetics", href: "#" },
    { label: "Clinical Study Reports", href: "#" },
    { label: "Manuscript & Journal Article Writing", href: "#" },
    { label: "Technical & Scientific Writing", href: "#" },
    { label: "Biomedical Engineering", href: "#" },
    { label: "Clinical Trial Protocol Writing", href: "#" },
    { label: "Clinical Trials", href: "#" },
    { label: "Medical Affairs", href: "#" },
    { label: "MDR Consulting", href: "#" },
    { label: "Medical Sciences", href: "#" },
    { label: "Medical Writing", href: "#" },
    { label: "Systematic Literature Review", href: "#" },
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Success Stories", href: "#" },
    { label: "How it Works", href: "#" },
    { label: "Browse Experts", href: "#" },
    { label: "Browse Projects", href: "#" },
    { label: "Testimonials", href: "#" },
    { label: "Sitemap", href: "#" },
    { label: "Client Terms and Conditions", href: "#" },
    { label: "Freelancer Terms and Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ];

  return (
    <footer className="bg-[#000000] text-white pt-[60px] pb-[30px] font-sans">
      <div className="container mx-auto px-4 max-w-[1170px]">
        {/* Top Action Row */}
        <div className="flex flex-wrap items-start justify-between mb-12 border-b border-[#333333] pb-10">
          <div className="flex gap-4 mb-8 md:mb-0">
            <a
              href="#"
              className="bg-[#2D5D67] text-white px-6 py-3 rounded-[4px] font-medium text-[16px] hover:bg-opacity-90 transition-colors"
            >
              Request a Service
            </a>
            <a
              href="#"
              className="bg-white text-[#1d353f] px-6 py-3 rounded-[4px] font-medium text-[16px] hover:bg-[#f4f7f6] transition-colors"
            >
              Become an Expert
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div>
              <h4 className="text-[16px] font-bold mb-3 text-white">Got Queries?</h4>
              <a href="#" className="text-[#999999] text-[14px] hover:text-white transition-colors">
                Frequently Asked Questions
              </a>
            </div>
            <div>
              <h4 className="text-[16px] font-bold mb-3 text-white">Contact Us</h4>
              <a href="mailto:contact@kolabtree.com" className="text-[#999999] text-[14px] hover:text-white transition-colors">
                contact@kolabtree.com
              </a>
            </div>
          </div>
        </div>

        {/* Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Experts by Service */}
          <div>
            <h4 className="text-[16px] font-bold mb-6 text-white uppercase tracking-wider">Experts by Service</h4>
            <div className="grid grid-cols-2 gap-y-3">
              {expertByServiceLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-[#999999] text-[14px] hover:text-white transition-colors block pr-4"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Experts by Subject */}
          <div>
            <h4 className="text-[16px] font-bold mb-6 text-white uppercase tracking-wider">Experts by Subject</h4>
            <div className="grid grid-cols-2 gap-y-3">
              {expertBySubjectLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-[#999999] text-[14px] hover:text-white transition-colors block pr-4"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="border-t border-[#333333] pt-8 mb-12">
          <h4 className="text-[16px] font-bold mb-6 text-white">Quick Links</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-3">
            {quickLinks.map((link, idx) => (
              <React.Fragment key={idx}>
                <a href={link.href} className="text-[#999999] text-[14px] hover:text-white transition-colors">
                  {link.label}
                </a>
                {idx < quickLinks.length - 1 && <span className="text-[#333333]">|</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Section: Address, Social, Payment */}
        <div className="border-t border-[#333333] pt-8 mb-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="text-[16px] font-bold mb-6 text-white">Address</h4>
            <p className="text-[#999999] text-[13px] leading-relaxed">
              Cactus Communications Limited, 15-19 Bloomsbury Way, Holborn, London WC1A 2TH, United Kingdom
            </p>
          </div>

          <div>
            <h4 className="text-[16px] font-bold mb-6 text-white">Follow Us</h4>
            <div className="flex flex-col gap-4">
              <a href="#" className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors text-[14px]">
                <span className="w-6 h-6 rounded-full bg-[#333333] flex items-center justify-center text-[12px] font-bold">B</span> Kolabtree Blog
              </a>
              <a href="#" className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors text-[14px]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg> Twitter
              </a>
              <a href="#" className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors text-[14px]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg> Facebook
              </a>
              <a href="#" className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors text-[14px]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> LinkedIn
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[16px] font-bold mb-6 text-white">Our Payment Partners</h4>
            <div className="bg-white rounded-[4px] p-4 inline-block">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/svgs/Payment_Partner_07_09_21-5.svg" 
                alt="Payment Partners" 
                width={200} 
                height={30}
                className="brightness-100"
              />
            </div>
          </div>
        </div>

        {/* Copyright Logo Footer */}
        <div className="border-t border-[#333333] pt-10 flex flex-col md:flex-row items-center justify-center gap-4">
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/svgs/cactus-logo-white-6.svg" 
            alt="Cactus Communications" 
            width={120} 
            height={30}
            className="opacity-90 hover:opacity-100 transition-opacity"
          />
          <p className="text-[#999999] text-[13px]">
            &copy; {currentYear} Cactus Communications Limited, UK. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;