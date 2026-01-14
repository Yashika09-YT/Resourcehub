import { Shield, Lock, Zap, Award } from "lucide-react";

export function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      title: "Verified & Certified Experts",
      description: "Every researcher undergoes rigorous verification of credentials and expertise"
    },
    {
      icon: Lock,
      title: "Confidential Collaboration",
      description: "Enterprise-grade security with NDAs and IP protection built-in"
    },
    {
      icon: Zap,
      title: "AI Matchmaking",
      description: "Advanced algorithms match you with the perfect researcher in minutes"
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Escrow payments and milestone-based delivery ensure project success"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Leading Organizations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of companies and universities who trust our platform 
            for their most critical research projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-4 group-hover:bg-indigo-200 transition-colors">
                <badge.icon className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {badge.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {badge.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">98%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">24h</div>
              <div className="text-sm text-gray-600">Avg. Match Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">200+</div>
              <div className="text-sm text-gray-600">Research Domains</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">50+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}