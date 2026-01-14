import Link from "next/link";
import { Linkedin, Twitter, Facebook, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white w-full">
      
      {/* TOP CTA */}
      <div className="py-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-start gap-10">
          
          <div className="flex gap-6">
            <Link
              href="/request-service"
              className="bg-blue-600 hover:bg-blue-700 px-10 py-4 font-semibold"
            >
              Request a Service
            </Link>
            <Link
              href="/join-expert"
              className="bg-white text-black px-10 py-4 font-semibold border"
            >
              Become an Expert
            </Link>
          </div>

          <div className="text-right">
            <h3 className="text-lg font-semibold mb-2">Got Queries?</h3>
            <Link href="/faq" className="block text-gray-400 hover:text-white underline">
              Frequently Asked Questions
            </Link>
            <p className="mt-2 text-gray-400">Contact Us</p>
            <a
              href="mailto:contact@kolabtree.com"
              className="text-gray-400 hover:text-white"
            >
              contact@kolabtree.com
            </a>
          </div>
        </div>
      </div>

      {/* EXPERTS SECTION */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Service Col 1 */}
          <div>
            <h4 className="font-semibold mb-6">Experts by Service</h4>
            <ul className="space-y-3 text-gray-400">
              <li>For Small Businesses</li>
              <li>Data Scientists & Analytics</li>
              <li>Scientific Consulting</li>
              <li>Statistical Review</li>
              <li>Food Science</li>
              <li>Medical Writing</li>
              <li>Clinical Research Consulting</li>
              <li>Clinical Evaluation Report Writing</li>
            </ul>
          </div>

          {/* Service Col 2 */}
          <div className="mt-10 md:mt-0">
            <ul className="space-y-3 text-gray-400">
              <li>EU MDR Consulting</li>
              <li>Scientific Writing</li>
              <li>Secondary Research</li>
              <li>Literature Search</li>
              <li>Scientific Editing</li>
              <li>Medical Device Consulting</li>
              <li>Healthcare</li>
              <li>Medical Research</li>
            </ul>
          </div>

          {/* Subject Col 1 */}
          <div>
            <h4 className="font-semibold mb-6">Experts by Subject</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Medical Devices</li>
              <li>Scientific Proofreading & Editing</li>
              <li>Science Communication</li>
              <li>Biotechnology and Bioengineering</li>
              <li>Genetics</li>
              <li>Clinical Study Reports</li>
              <li>Manuscript & Journal Article Writing</li>
              <li>Technical & Scientific Writing</li>
            </ul>
          </div>

          {/* Subject Col 2 */}
          <div className="mt-10 md:mt-0">
            <ul className="space-y-3 text-gray-400">
              <li>Biomedical Engineering</li>
              <li>Clinical Trial Protocol Writing</li>
              <li>Clinical Trials</li>
              <li>Medical Affairs</li>
              <li>MDR Consulting</li>
              <li>Medical Sciences</li>
              <li>Medical Writing</li>
              <li>Systematic Literature Review</li>
            </ul>
          </div>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className="border-t border-gray-800 py-10 text-center text-gray-400">
        <div className="space-y-4">
          <div className="flex flex-wrap justify-center gap-2">
            {["Home","Success Stories","How it Works","Browse Experts","Browse Projects","Testimonials","Sitemap"].map((l,i)=>(
              <span key={i}>{l}{i<6 && " |"}</span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {["Client Terms and Conditions","Freelancer Terms and Conditions","Privacy Policy","Cookie Policy"].map((l,i)=>(
              <span key={i}>{l}{i<3 && " |"}</span>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="text-gray-400">
            Cactus Communications Limited<br />
            15-19 Bloomsbury Way<br />
            London WC1A 2TH, United Kingdom
          </div>

          <div className="text-center">
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex justify-center gap-6">
              <FileText />
              <Twitter />
              <Facebook />
              <Linkedin />
            </div>
          </div>

          <div className="text-right">
            <h4 className="font-semibold mb-4">Our Payment Partners</h4>
            <div className="flex justify-end gap-3 text-gray-400">
              <span>Visa</span>
              <span>Mastercard</span>
              <span>PayPal</span>
              <span>AmEx</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
