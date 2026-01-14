import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Users, Search, CreditCard } from "lucide-react";

export default function HowItWorksPage() {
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
            How ResearchHub Works
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connect with verified researchers in 3 simple steps
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">1. Post Your Project</h3>
              <p className="text-gray-600 mb-6">
                Describe your research needs and our AI will match you with qualified experts
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <CheckCircle className="h-5 w-5 text-green-500 inline mr-2" />
                <span className="text-sm">AI-powered matching</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">2. Review Proposals</h3>
              <p className="text-gray-600 mb-6">
                Get proposals from verified researchers and choose the best fit
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <CheckCircle className="h-5 w-5 text-green-500 inline mr-2" />
                <span className="text-sm">Verified experts only</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">3. Secure Payment</h3>
              <p className="text-gray-600 mb-6">
                Pay securely through our escrow system with milestone-based releases
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <CheckCircle className="h-5 w-5 text-green-500 inline mr-2" />
                <span className="text-sm">100% secure payments</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Research Project?
          </h2>
          <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100" asChild>
            <Link href="/auth/register?type=client">
              Post Your Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}