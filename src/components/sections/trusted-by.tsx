import { Star } from "lucide-react";

export function TrustedBy() {
  return (
    <section className="bg-[#f2f5f6] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left Side - Heading and Logos */}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Trusted by</h2>
            <div className="flex flex-wrap items-center gap-8">
              {/* NASA Logo */}
              <div className="h-10 flex items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-3xl font-bold text-blue-900">NASA</span>
              </div>
              
              {/* Scripps Research Logo */}
              <div className="h-10 flex items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-xl font-semibold text-gray-700">Scripps Research</span>
              </div>
              
              {/* Volkswagen Logo */}
              <div className="h-10 flex items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-xl font-bold text-blue-600">VW</span>
              </div>
              
              {/* Peterson's Logo */}
              <div className="h-10 flex items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-xl font-semibold text-gray-700">Peterson's</span>
              </div>
            </div>
          </div>

          {/* Right Side - Trust Card */}
          <div className="bg-white rounded-lg shadow-sm p-5 min-w-[260px]">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">See our 316 reviews on</p>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-xl font-bold text-gray-800">Trustpilot</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-green-500 fill-green-500" />
                ))}n              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
