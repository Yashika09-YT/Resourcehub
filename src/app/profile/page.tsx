"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/Footer";
import { CheckCircle, ShieldCheck, Award, FileText } from "lucide-react";

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/");
      return;
    }
    if (user) {
      fetchProfile();
    }
  }, [user, authLoading]);

  const fetchProfile = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user?.id)
      .single();
    setProfile(data);
    setLoading(false);
  };

  const handleApplyVerification = async () => {
    alert("Verification request submitted! Admin will review your credentials (ID, Degrees, Publications).");
    // Placeholder for actual logic
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-[#e2e8f0] flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-32 h-32 rounded-full bg-[#2d5d67] flex items-center justify-center text-white text-4xl font-bold">
              {profile?.full_name?.[0]}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-[#1e3a8a] mb-2">{profile?.full_name}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-4">
                {profile?.is_verified && (
                  <span className="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    <ShieldCheck className="w-3 h-3" /> Verified Researcher
                  </span>
                )}
                {profile?.is_certified && (
                  <span className="flex items-center gap-1 text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                    <Award className="w-3 h-3" /> Certified Professional
                  </span>
                )}
              </div>
              <p className="text-[#64748b] max-w-xl">{profile?.bio || "No bio provided yet."}</p>
            </div>
            <button className="px-6 py-2 border border-[#cbd5e1] rounded-md text-sm font-semibold hover:bg-gray-50">
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Verification Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
              <h3 className="text-lg font-bold text-[#1e3a8a] mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2d5d67]" /> 
                Trust & Verification
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <div className="text-sm font-bold text-[#1e293b]">ID & Degree Verification</div>
                    <div className="text-xs text-[#64748b]">Upload proof to get the 'Verified' badge</div>
                  </div>
                  {profile?.is_verified ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <button 
                      onClick={handleApplyVerification}
                      className="text-xs font-bold text-[#2d5d67] hover:underline"
                    >
                      Apply Now
                    </button>
                  )}
                </div>

                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <div className="text-sm font-bold text-[#1e293b]">Platform Certification</div>
                    <div className="text-xs text-[#64748b]">Pass our R&D exam to become 'Certified'</div>
                  </div>
                  {profile?.is_certified ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <button className="text-xs font-bold text-[#2d5d67] hover:underline">
                      Take Exam
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Skills & Stats Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
              <h3 className="text-lg font-bold text-[#1e3a8a] mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#2d5d67]" /> 
                Research Expertise
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#64748b] uppercase">Degrees</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile?.degrees?.map((deg: string, i: number) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">{deg}</span>
                    )) || <span className="text-xs text-gray-400 italic">No degrees listed</span>}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#64748b] uppercase">Skills</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile?.skills?.map((skill: string, i: number) => (
                      <span key={i} className="text-xs bg-[#f0fdfa] text-[#2d5d67] px-2 py-1 rounded border border-[#ccfbf1]">
                        {skill}
                      </span>
                    )) || <span className="text-xs text-gray-400 italic">No skills listed</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
