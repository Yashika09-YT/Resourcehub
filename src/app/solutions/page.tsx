import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Beaker, Brain, Database, Microscope, Calculator, Atom } from "lucide-react";

const solutions = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Custom AI models, deep learning algorithms, and ML consulting",
    features: ["Neural Networks", "Computer Vision", "NLP", "Predictive Analytics"],
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-600"
  },
  {
    icon: Beaker,
    title: "Biomedical Research",
    description: "Clinical trials, drug discovery, and medical device development",
    features: ["Clinical Studies", "FDA Approval", "Biomarkers", "Medical Devices"],
    bgColor: "bg-green-100",
    textColor: "text-green-600"
  },
  {
    icon: Database,
    title: "Data Science",
    description: "Statistical analysis, data mining, and business intelligence",
    features: ["Statistical Modeling", "Data Visualization", "Big Data", "Analytics"],
    bgColor: "bg-blue-100",
    textColor: "text-blue-600"
  },
  {
    icon: Microscope,
    title: "Life Sciences",
    description: "Genomics, proteomics, and biotechnology research",
    features: ["Genomic Analysis", "Protein Studies", "Biotech", "Molecular Biology"],
    bgColor: "bg-purple-100",
    textColor: "text-purple-600"
  },
  {
    icon: Calculator,
    title: "Engineering",
    description: "Mechanical, electrical, and software engineering solutions",
    features: ["CAD Design", "Simulation", "Prototyping", "Testing"],
    bgColor: "bg-orange-100",
    textColor: "text-orange-600"
  },
  {
    icon: Atom,
    title: "Physical Sciences",
    description: "Chemistry, physics, and materials science research",
    features: ["Material Analysis", "Chemical Synthesis", "Physics Modeling", "Lab Testing"],
    bgColor: "bg-red-100",
    textColor: "text-red-600"
  }
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">ResearchHub</span>
            </Link>
            <Button asChild>
              <Link href="/auth/register?type=client">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Research Solutions for Every Domain
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Access specialized expertise across 200+ research domains with our comprehensive solutions
          </p>
          <Button size="lg" asChild>
            <Link href="/auth/register?type=client">
              Explore Solutions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                  <div className={`w-12 h-12 ${solution.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                    <Icon className={`h-6 w-6 ${solution.textColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.description}</p>
                  <ul className="space-y-2 mb-6">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/find-expert">Find Experts</Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Our experts can create tailored research solutions for your specific needs
          </p>
          <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100" asChild>
            <Link href="/auth/register?type=client">
              Request Custom Solution
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}