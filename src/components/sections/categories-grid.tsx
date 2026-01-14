import Link from "next/link";
import { categories } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";

export function CategoriesGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Research Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find experts across 200+ research domains. From cutting-edge AI to sustainable 
            solutions, we have verified researchers for every field.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/projects?category=${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="group"
            >
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-200 transition-all duration-200">
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.count.toLocaleString()} projects
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories */}
        <div className="text-center">
          <Link
            href="/categories"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View All 200+ Categories
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* Featured Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="text-3xl font-bold text-indigo-600 mb-2">10,000+</div>
            <div className="text-gray-600">Verified Researchers</div>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="text-3xl font-bold text-green-600 mb-2">$50M+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}