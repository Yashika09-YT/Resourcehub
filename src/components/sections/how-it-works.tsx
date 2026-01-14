import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Users, MessageSquare, CreditCard, User, Search, Send, DollarSign } from "lucide-react";

export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<'client' | 'researcher'>('client');

  const clientSteps = [
    {
      icon: FileText,
      title: "Post Your Project",
      description: "Describe your research needs, budget, and timeline. Our AI analyzes your requirements.",
      details: "Multi-step form with smart suggestions"
    },
    {
      icon: Users,
      title: "Get AI Matches",
      description: "Receive 5 pre-verified researchers matched to your project within 24 hours.",
      details: "Verified credentials & expertise scores"
    },
    {
      icon: MessageSquare,
      title: "Collaborate Securely",
      description: "Interview candidates, negotiate terms, and manage the project through our platform.",
      details: "Built-in messaging & file sharing"
    },
    {
      icon: CreditCard,
      title: "Pay with Confidence",
      description: "Funds held in escrow until milestones are completed to your satisfaction.",
      details: "Milestone-based payments & protection"
    }
  ];

  const researcherSteps = [
    {
      icon: User,
      title: "Create Profile",
      description: "Build your verified profile with credentials, publications, and expertise areas.",
      details: "Verification process & skill assessment"
    },
    {
      icon: Search,
      title: "Browse & Get Matched",
      description: "Browse projects or get matched automatically based on your expertise and interests.",
      details: "AI recommendations & smart filtering"
    },
    {
      icon: Send,
      title: "Submit Proposals",
      description: "Send tailored proposals with your approach, timeline, and pricing.",
      details: "Template library & success tips"
    },
    {
      icon: DollarSign,
      title: "Earn & Grow",
      description: "Complete projects, build your reputation, and access higher-value opportunities.",
      details: "Performance tracking & career growth"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, secure, and efficient. Get started in minutes, not months.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-lg">
            <Button
              variant={activeTab === 'client' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('client')}
              className="px-6 py-2"
            >
              For Clients
            </Button>
            <Button
              variant={activeTab === 'researcher' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('researcher')}
              className="px-6 py-2"
            >
              For Researchers
            </Button>
          </div>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'client' && (
            <div className="space-y-8">
              {clientSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-xl group-hover:bg-indigo-200 transition-colors">
                      <step.icon className="h-6 w-6 text-indigo-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-indigo-600">Step {index + 1}</span>
                      <div className="h-px bg-gray-200 flex-1"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-2">{step.description}</p>
                    <p className="text-sm text-gray-500">{step.details}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'researcher' && (
            <div className="space-y-8">
              {researcherSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl group-hover:bg-green-200 transition-colors">
                      <step.icon className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-green-600">Step {index + 1}</span>
                      <div className="h-px bg-gray-200 flex-1"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-2">{step.description}</p>
                    <p className="text-sm text-gray-500">{step.details}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <a href={activeTab === 'client' ? '/auth/register?type=client' : '/auth/register?type=researcher'}>
              Get Started as {activeTab === 'client' ? 'Client' : 'Researcher'}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}