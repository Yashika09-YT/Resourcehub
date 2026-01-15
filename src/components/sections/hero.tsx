"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

// Array of hero images that will rotate - using Unsplash professional researcher images
const heroImages = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&h=600&fit=crop&q=80",
];

const expertProfiles = [
  { name: "Dr. Sarah Chen", role: "AI Research Scientist", rating: 5 },
  { name: "Dr. Emily Rodriguez", role: "Biomedical Engineer", rating: 5 },
  { name: "Dr. Michael Zhang", role: "Data Science Expert", rating: 5 },
];

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate images every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white pt-6 pb-4 lg:pt-8 lg:pb-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Get a Verified Researcher{" "}
                <span className="block mt-2">
                  Matched to Your Project{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    Instantly with AI
                  </span>
                </span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Connect with certified researchers across 200+ domains.
                Our AI matches your project with the perfect expert in minutes, not weeks.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 text-base rounded-lg shadow-lg hover:shadow-xl transition-all" asChild>
                  <Link href="/auth/register?type=client">
                    Request a Service
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-indigo-600 hover:bg-indigo-50 px-6 py-3 text-base rounded-lg transition-all" asChild>
                  <Link href="/auth/register?type=researcher">
                    Join as an Expert
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative hidden lg:block">
              <div className="relative w-full max-w-md mx-auto">
                {/* Image Card with Carousel */}
                <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  {heroImages.map((image, index) => (
                    <div
                      key={image}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentImageIndex ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`Research expert ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                    </div>
                  ))}
                </div>

                {/* Floating Profile Card */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-4 w-60">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                      SC
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{expertProfiles[currentImageIndex]?.name || "Dr. Sarah Chen"}</h3>
                      <p className="text-xs text-gray-600">{expertProfiles[currentImageIndex]?.role || "AI Research Scientist"}</p>
                    </div>
                  </div>
                  <div className="flex items-center mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                    ))}
                    <span className="ml-2 text-xs font-medium text-gray-700">5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}