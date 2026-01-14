import { CheckCircle, Shield, Workflow, Globe, Clock, Award } from "lucide-react";

export function WhyUs() {
  const features = [
    {
      icon: CheckCircle,
      title: "Research-Only Marketplace",
      description: "Unlike general freelance platforms, we exclusively focus on research and innovation projects, ensuring higher quality matches and specialized expertise."
    },
    {
      icon: Shield,
      title: "Rigorous Verification Process",
      description: "Every researcher undergoes comprehensive credential verification including degree validation, publication checks, and expertise assessment."
    },
    {
      icon: Workflow,
      title: "Dedicated R&D Workflows",
      description: "Purpose-built tools for research collaboration including milestone tracking, IP protection, and academic-grade documentation standards."
    },
    {
      icon: Globe,
      title: "Global Expert Network",
      description: "Access researchers from top universities and institutions worldwide, spanning 200+ research domains and 50+ countries."
    },
    {
      icon: Clock,
      title: "AI-Powered Matching",
      description: "Our advanced algorithms analyze project requirements and researcher expertise to deliver perfect matches in under 24 hours."
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Escrow payments, milestone-based delivery, and our quality guarantee ensure successful project completion every time."
    }
  ];

  return (
    <section className="py-20 bg-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose ResearchHub?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're not just another freelance platform. We're built specifically for research 
            and innovation, with features and safeguards that matter to serious researchers and organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-xl mb-6">
                <feature.icon className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            ResearchHub vs. General Freelance Platforms
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold text-indigo-600">ResearchHub</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-500">Others</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-4 px-4 text-gray-900">Research-focused matching</td>
                  <td className="py-4 px-4 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400">✕</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-900">Credential verification</td>
                  <td className="py-4 px-4 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400">Basic</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-900">IP protection built-in</td>
                  <td className="py-4 px-4 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400">✕</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-900">Academic-grade workflows</td>
                  <td className="py-4 px-4 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400">✕</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-900">AI-powered matching</td>
                  <td className="py-4 px-4 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400">Basic</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}