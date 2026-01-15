import { Shield, Lock, Eye, ArrowRight } from "lucide-react";
import Link from "next/link";

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Post Project",
      description: "Create a public or private project and receive quotes from experts.",
    },
    {
      number: 2,
      title: "Collaborate",
      description: "Work with an expert best suited to your requirements.",
    },
    {
      number: 3,
      title: "Satisfaction",
      description: "Approve the work only when the project is satisfactorily completed.",
    },
  ];

  const infoCards = [
    {
      icon: Shield,
      title: "Confidentiality",
      description: "Your project details and intellectual property are protected with strict confidentiality agreements.",
    },
    {
      icon: Lock,
      title: "Privacy",
      description: "We ensure your personal information and project data remain secure and private at all times.",
    },
    {
      icon: Eye,
      title: "Security",
      description: "Enterprise-grade security measures protect your transactions and communications on our platform.",
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-indigo-100 via-purple-100 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>
        </div>

        {/* Steps with Flow */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4 mb-10">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="text-center flex-shrink-0">
                <div className="flex justify-center mb-3">
                  <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-700 max-w-xs">{step.description}</p>
              </div>
              
              {/* Arrow between steps (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex items-center mx-6">
                  <ArrowRight className="w-5 h-5 text-indigo-500" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Link */}
        <div className="text-center mb-12">
          <Link
            href="/services"
            className="text-indigo-600 hover:underline font-medium inline-flex items-center gap-1 transition-all"
          >
            Request a Service →
          </Link>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <card.icon className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 text-center mb-3">{card.title}</h3>
              <p className="text-sm text-gray-600 text-center">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
