"use client";

import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { ExpertsShowcase } from "@/components/sections/experts-showcase";
import { ExpertsSolveProblems } from "@/components/sections/experts-solve-problems";
import { SuccessStories } from "@/components/sections/success-stories";
import { HowItWorks } from "@/components/sections/how-it-works";
import { CategoriesGrid } from "@/components/sections/categories-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Hero />
      <main>
        <TrustedBy />
        <ExpertsShowcase />
        <ExpertsSolveProblems />
        <SuccessStories />
        <HowItWorks />
        <CategoriesGrid />
        <Testimonials />
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
}
