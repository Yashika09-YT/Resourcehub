import Link from "next/link";
import { Linkedin, Twitter, Facebook, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white w-full">
      
      {/* TOP CTA */}
      <div className="py-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link
                href="/services"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 font-semibold rounded text-center transition-colors"
              >
                Request a Service
              </Link>
              <Link
                href="/find-expert"
                className="bg-white text-black hover:bg-gray-100 px-8 py-3 font-semibold rounded text-center transition-colors"
              >
                Become an Expert
              </Link>
            </div>

            <div className="text-left lg:text-right">
              <h3 className="text-xl font-semibold mb-4">Got Queries?</h3>
              <Link 
                href="/faq" 
                className="block text-gray-300 hover:text-white hover:underline mb-3 transition-colors"
              >
                Frequently Asked Questions
              </Link>
              <p className="text-gray-400 mb-2">Contact Us</p>
              <a
                href="mailto:contact@kolabtree.com"
                className="text-gray-300 hover:text-white hover:underline transition-colors"
              >
                contact@kolabtree.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* EXPERTS SECTION */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Experts by Service */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Experts by Service</h4>
              <ul className="space-y-3">
                {[
                  "For Small Businesses",
                  "Data Scientists & Analytics", 
                  "Scientific Consulting",
                  "Statistical Review",
                  "Food Science",
                  "Medical Writing",
                  "Clinical Research Consulting",
                  "Clinical Evaluation Report Writing"
                ].map((item, index) => (
                  <li key={index}>
                    <Link href="#" className="text-gray-400 hover:text-white hover:underline transition-colors text-sm">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Services</h4>
              <ul className="space-y-3">
                {[
                  "EU MDR Consulting",
                  "Scientific Writing",
                  "Secondary Research", 
                  "Literature Search",
                  "Scientific Editing",
                  "Medical Device Consulting",
                  "Healthcare",
                  "Medical Research"
                ].map((item, index) => (
                  <li key={index}>
                    <Link href="#" className="text-gray-400 hover:text-white hover:underline transition-colors text-sm">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experts by Subject */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Experts by Subject</h4>
              <ul className="space-y-3">
                {[
                  "Medical Devices",
                  "Scientific Proofreading & Editing",
                  "Science Communication",
                  "Biotechnology and Bioengineering",
                  "Genetics",
                  "Clinical Study Reports",
                  "Manuscript & Journal Article Writing",
                  "Technical & Scientific Writing"
                ].map((item, index) => (
                  <li key={index}>
                    <Link href="#" className="text-gray-400 hover:text-white hover:underline transition-colors text-sm">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Domains */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Key Domains</h4>
              <ul className="space-y-3">
                {[
                  "Biomedical Engineering",
                  "Clinical Trial Protocol Writing",
                  "Clinical Trials",
                  "Medical Affairs",
                  "MDR Consulting",
                  "Medical Sciences",
                  "Medical Writing",
                  "Systematic Literature Review"
                ].map((item, index) => (
                  <li key={index}>
                    <Link href="#" className="text-gray-400 hover:text-white hover:underline transition-colors text-sm">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="flex flex-wrap justify-center gap-1 text-sm">
              {[
                { text: "Home", href: "/" },
                { text: "Success Stories", href: "/success-stories" },
                { text: "How it Works", href: "/how-it-works" },
                { text: "Browse Experts", href: "/experts" },
                { text: "Browse Projects", href: "/projects" },
                { text: "Testimonials", href: "#testimonials" },
                { text: "Sitemap", href: "/sitemap" }
              ].map((link, index) => (
                <span key={index} className="text-gray-400">
                  <Link href={link.href} className="hover:text-white hover:underline transition-colors">
                    {link.text}
                  </Link>
                  {index < 6 && <span className="mx-2">|</span>}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-1 text-sm">
              {[
                { text: "Client Terms and Conditions", href: "/terms-client" },
                { text: "Freelancer Terms and Conditions", href: "/terms-freelancer" },
                { text: "Privacy Policy", href: "/privacy" },
                { text: "Cookie Policy", href: "/cookies" }
              ].map((link, index) => (
                <span key={index} className="text-gray-400">
                  <Link href={link.href} className="hover:text-white hover:underline transition-colors">
                    {link.text}
                  </Link>
                  {index < 3 && <span className="mx-2">|</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>Cactus Communications Limited</p>
              <p>15-19 Bloomsbury Way</p>
              <p>London WC1A 2TH, United Kingdom</p>
            </div>

            <div className="text-center">
              <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
              <div className="flex justify-center gap-4">
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <FileText className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="text-center md:text-right">
              <h4 className="font-semibold mb-4 text-white">Our Payment Partners</h4>
              <div className="flex justify-center md:justify-end gap-3 text-gray-400 text-sm">
                <span>Visa</span>
                <span>Mastercard</span>
                <span>PayPal</span>
                <span>AmEx</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}
