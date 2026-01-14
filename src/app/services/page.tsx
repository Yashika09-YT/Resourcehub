import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Users, Shield, Clock, CheckCircle, Star } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Research Writing",
    description: "Professional research papers, grants, and technical documentation",
    price: "Starting at $50/page",
    features: ["Peer Review Ready", "Citation Management", "Plagiarism Check", "Multiple Revisions"],
    popular: false
  },
  {
    icon: Users,
    title: "Consulting Services",
    description: "Expert consultation and strategic research guidance",
    price: "Starting at $75/hour",
    features: ["1-on-1 Sessions", "Strategic Planning", "Methodology Design", "Progress Reviews"],
    popular: true
  },
  {
    icon: Shield,
    title: "Data Analysis",
    description: "Statistical analysis, modeling, and data interpretation",
    price: "Starting at $100/project",
    features: ["Statistical Tests", "Data Visualization", "Report Generation", "Raw Data Included"],
    popular: false
  }
];

const testimonials = [
  {
    name: "Dr. James Wilson",
    role: "Research Director",
    company: "BioTech Corp",
    content: "ResearchHub helped us complete our FDA submission 3 months ahead of schedule.",
    rating: 5
  },
  {
    name: "Prof. Maria Garcia",
    role: "University Professor",
    company: "Stanford University",
    content: "The quality of research writing exceeded our expectations. Highly recommended.",
    rating: 5
  }
];

export default function ServicesPage() {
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
            Professional Research Services
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            From research writing to data analysis, get expert services delivered on time
          </p>
          <Button size="lg" asChild>
            <Link href="/auth/register?type=client">
              Browse Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Core Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className={`bg-white border-2 rounded-xl p-8 relative ${service.popular ? 'border-indigo-600' : 'border-gray-200'} hover:shadow-lg transition-shadow`}>
                  {service.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="text-2xl font-bold text-indigo-600 mb-6">{service.price}</div>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${service.popular ? 'bg-indigo-600 hover:bg-indigo-700' : ''}`} variant={service.popular ? 'default' : 'outline'} asChild>
                    <Link href="/auth/register?type=client">Get Started</Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How Our Services Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Submit Request</h3>
              <p className="text-sm text-gray-600">Describe your project requirements</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Get Matched</h3>
              <p className="text-sm text-gray-600">AI matches you with qualified experts</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Collaborate</h3>
              <p className="text-sm text-gray-600">Work directly with your expert</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Receive Results</h3>
              <p className="text-sm text-gray-600">Get high-quality deliverables</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Research Project?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of satisfied clients who trust ResearchHub
          </p>
          <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100" asChild>
            <Link href="/auth/register?type=client">
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}