import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Filter, Star, MapPin, Clock } from "lucide-react";

const experts = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    title: "AI Research Scientist",
    rating: 5.0,
    reviews: 127,
    hourlyRate: 85,
    location: "Stanford, CA",
    expertise: ["Machine Learning", "Deep Learning", "Computer Vision"],
    avatar: "SC"
  },
  {
    id: 2,
    name: "Dr. Michael Rodriguez",
    title: "Biomedical Engineer",
    rating: 4.9,
    reviews: 89,
    hourlyRate: 75,
    location: "Boston, MA",
    expertise: ["Bioengineering", "Medical Devices", "FDA Approval"],
    avatar: "MR"
  },
  {
    id: 3,
    name: "Dr. Emily Zhang",
    title: "Data Science Expert",
    rating: 4.8,
    reviews: 156,
    hourlyRate: 90,
    location: "Seattle, WA",
    expertise: ["Statistical Analysis", "Python", "R Programming"],
    avatar: "EZ"
  }
];

export default function FindExpertPage() {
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
              <Link href="/auth/register?type=client">Post Project</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Find Research Experts
          </h1>
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by expertise, skills, or keywords..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="px-6">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["AI & Machine Learning", "Biomedical", "Data Science", "Chemistry", "Physics"].map((tag) => (
              <button key={tag} className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm hover:bg-gray-50">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experts.map((expert) => (
              <div key={expert.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {expert.avatar}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900">{expert.name}</h3>
                    <p className="text-sm text-gray-600">{expert.title}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="ml-2 text-sm font-medium">{expert.rating}</span>
                    <span className="ml-1 text-sm text-gray-500">({expert.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  {expert.location}
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Clock className="h-4 w-4 mr-1" />
                  ${expert.hourlyRate}/hour
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {expert.expertise.slice(0, 2).map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                  {expert.expertise.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{expert.expertise.length - 2} more
                    </span>
                  )}
                </div>

                <Button className="w-full" asChild>
                  <Link href={`/experts/${expert.id}`}>View Profile</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}