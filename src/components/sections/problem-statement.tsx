import { Building2, GraduationCap, Users, Lightbulb } from "lucide-react";

export function ProblemStatement() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solving Critical Challenges in Research Collaboration
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Traditional research hiring is broken. We're fixing it with AI-powered matching 
            and verified expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* For Companies & Universities */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-xl">
                <Building2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Companies & Universities</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Finding Qualified Researchers Takes Months</h4>
                  <p className="text-gray-600">Traditional hiring processes are slow, expensive, and often result in mismatched expertise.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">No Way to Verify Research Credentials</h4>
                  <p className="text-gray-600">Difficult to validate publications, degrees, and actual research experience before hiring.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Limited Access to Specialized Expertise</h4>
                  <p className="text-gray-600">Niche research areas require experts who are hard to find through traditional channels.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">High Risk of Project Failure</h4>
                  <p className="text-gray-600">No standardized way to ensure quality delivery and protect intellectual property.</p>
                </div>
              </div>
            </div>
          </div>

          {/* For Researchers & Scientists */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl">
                <GraduationCap className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Researchers & Scientists</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Limited Access to Quality Projects</h4>
                  <p className="text-gray-600">Most opportunities are hidden in closed networks or require extensive networking.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Difficulty Showcasing Expertise</h4>
                  <p className="text-gray-600">No standardized way to demonstrate research credentials and past project success.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Inconsistent Project Flow</h4>
                  <p className="text-gray-600">Feast or famine cycle with unpredictable income and project availability.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Payment and Contract Issues</h4>
                  <p className="text-gray-600">Complex negotiations, delayed payments, and unclear project scope definitions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Solution Preview */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-full">
            <Lightbulb className="h-5 w-5 mr-2" />
            <span className="font-medium">Our AI-powered platform solves all these problems</span>
          </div>
        </div>
      </div>
    </section>
  );
}