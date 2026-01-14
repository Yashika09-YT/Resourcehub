"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/Footer";
import { Star, Shield, Zap, BookOpen } from "lucide-react";

function AuthContent() {
  const { signInWithGoogle, loading, user } = useAuth();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "freelancer";
  const isClient = role === "client";

  if (user) {
    // If already logged in, the onboarding or dashboard will handle redirection
    // but we can provide a small helper here if needed.
    window.location.href = "/onboarding?role=" + role;
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#fdfdfd]">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Context/Benefits */}
          <div className="hidden lg:block space-y-8">
            <h1 className="text-[36px] font-semibold text-[#1d353f] leading-tight">
              {isClient 
                ? "Hire verified researchers for your breakthrough projects" 
                : "Join the world's first research innovation economy"}
            </h1>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-[#2d5d67]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d353f]">Verified Experts Only</h3>
                  <p className="text-sm text-[#555]">Access a global network of certified PhDs and researchers.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-[#2d5d67]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d353f]">AI-Powered Matchmaking</h3>
                  <p className="text-sm text-[#555]">Get matched with the perfect expertise in minutes, not days.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-[#2d5d67]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d353f]">Secure Collaboration</h3>
                  <p className="text-sm text-[#555]">Work in a confidential environment with built-in R&D tools.</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#e6e6e6]">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-[#2d5d67] text-[#2d5d67]" />)}
                </div>
                <span className="text-sm font-semibold text-[#1d353f]">4.9/5 Trustpilot Rating</span>
              </div>
              <p className="text-xs text-[#555]">Trusted by NASA, Volkswagen, and 3,200+ businesses globally.</p>
            </div>
          </div>

          {/* Right Side: Auth Card */}
          <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-[#e6e6e6] w-full max-w-[480px] mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#1d353f] mb-2">
                {isClient ? "Find Your Expert" : "Start Researching"}
              </h2>
              <p className="text-[#555] text-sm">
                {isClient 
                  ? "Sign up to post your project and get matched." 
                  : "Join our network of 20,000+ global scientists."}
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => signInWithGoogle(role)}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 border border-[#e6e6e6] text-[#1d353f] py-3.5 px-4 rounded-lg hover:bg-[#f4f7f6] transition-all font-medium disabled:opacity-50"
              >
                <img 
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  className="w-5 h-5"
                />
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center justify-center py-4">
                <hr className="w-full border-[#e6e6e6]" />
                <span className="absolute bg-white px-3 text-[10px] text-[#999] font-bold tracking-widest uppercase">Safety First</span>
              </div>

              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e6e6e6]">
                <div className="flex gap-3">
                  <input type="checkbox" id="privacy-agree" className="w-5 h-5 mt-0.5 accent-[#2d5d67]" defaultChecked />
                  <label htmlFor="privacy-agree" className="text-xs text-[#555] leading-relaxed">
                    I agree to the <a href="#" className="text-[#2d5d67] font-semibold hover:underline">Privacy Policy</a> and <a href="#" className="text-[#2d5d67] font-semibold hover:underline">Academic Integrity Policy</a>. My personal details will remain anonymous by default.
                  </label>
                </div>
              </div>

              <p className="text-center text-[11px] text-[#999] mt-6 leading-relaxed">
                By continuing, you agree to our Terms of Service. This is the world&apos;s first research innovation economy.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <AuthContent />
    </Suspense>
  );
}
