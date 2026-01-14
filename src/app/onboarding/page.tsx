"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/Footer";

export default function OnboardingPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") as "client" | "freelancer" | null;

  const [role, setRole] = useState<"client" | "freelancer" | null>(initialRole);
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/");
    }
    if (user) {
      // Check if profile already exists
      supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single()
        .then(({ data }) => {
          if (data?.role) {
            router.push("/dashboard");
          }
        });
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !role) return;

    setLoading(true);
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: fullName,
      role: role,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Error creating profile:", error);
      alert("Error creating profile. Please try again.");
    } else {
      router.push("/dashboard");
    }
    setLoading(false);
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-[#e2e8f0] w-full max-w-md">
          <h1 className="text-2xl font-bold text-[#1e3a8a] mb-2 text-center">Complete Your Profile</h1>
          <p className="text-[#64748b] mb-8 text-center">Tell us how you want to use the platform</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] focus:border-transparent outline-none"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-4">
                I am a...
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole("client")}
                  className={`p-4 border-2 rounded-lg text-center transition-all ${
                    role === "client"
                      ? "border-[#2d5d67] bg-[#f0fdfa] text-[#2d5d67]"
                      : "border-[#e2e8f0] hover:border-[#cbd5e1] text-[#64748b]"
                  }`}
                >
                  <div className="font-bold mb-1">Client</div>
                  <div className="text-xs">I want to hire researchers</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("freelancer")}
                  className={`p-4 border-2 rounded-lg text-center transition-all ${
                    role === "freelancer"
                      ? "border-[#2d5d67] bg-[#f0fdfa] text-[#2d5d67]"
                      : "border-[#e2e8f0] hover:border-[#cbd5e1] text-[#64748b]"
                  }`}
                >
                  <div className="font-bold mb-1">Researcher</div>
                  <div className="text-xs">I want to find projects</div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !role}
              className="w-full bg-[#2d5d67] text-white py-3 rounded-md font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {loading ? "Saving..." : "Get Started"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
