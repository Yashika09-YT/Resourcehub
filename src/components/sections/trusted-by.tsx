import { Star } from "lucide-react";

export function TrustedBy() {
  return (
    <section className="bg-white border-t border-gray-100 py-3">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Left Side - Heading and Logos */}
          <div className="flex-1 flex items-center gap-6">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider whitespace-nowrap">Trusted by</span>
            <div className="flex flex-wrap items-center gap-6">
              <span className="text-xl font-bold text-blue-900 opacity-60 hover:opacity-100 transition-opacity">NASA</span>
              <span className="text-base font-semibold text-gray-700 opacity-60 hover:opacity-100 transition-opacity">Scripps Research</span>
              <span className="text-lg font-bold text-blue-600 opacity-60 hover:opacity-100 transition-opacity">VW</span>
              <span className="text-base font-semibold text-gray-700 opacity-60 hover:opacity-100 transition-opacity">Peterson's</span>
            </div>
          </div>

          {/* Right Side - Trust Card */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-2 border border-gray-200">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">316 reviews on</span>
              <span className="text-sm font-bold text-gray-900">Trustpilot</span>
            </div>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 text-green-500 fill-green-500" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
