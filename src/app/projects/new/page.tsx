"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/Footer";

export default function NewProjectPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    deliverables: "",
    deadline: "",
    budget_range: "",
    skills_required: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/");
      return;
    }
    if (user) {
      supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()
        .then(({ data }) => {
          if (data?.role !== "client") {
            router.push("/dashboard");
          }
          setProfile(data);
        });
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    const { error } = await supabase.from("projects").insert({
      client_id: user.id,
      title: formData.title,
      description: formData.description,
      requirements: formData.requirements,
      deliverables: formData.deliverables,
      deadline: formData.deadline || null,
      budget_range: formData.budget_range,
      skills_required: formData.skills_required.split(",").map(s => s.trim()),
      status: "open",
    });

    if (error) {
      console.error("Error creating project:", error);
      alert("Error creating project. Please try again.");
    } else {
      router.push("/dashboard");
    }
    setLoading(false);
  };

  if (authLoading || !profile) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[#1e3a8a] mb-2">Post a New Project</h1>
          <p className="text-[#64748b] mb-8">Describe your research needs to find the perfect expert.</p>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-[#e2e8f0] space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">Project Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                placeholder="e.g. AI-driven Data Analysis for Clinical Trials"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">Brief Introduction & Description</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                placeholder="Explain what the project is about..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">Detailed Requirements</label>
              <textarea
                rows={4}
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                placeholder="List specific technical requirements..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">Expected Deliverables</label>
              <textarea
                rows={3}
                value={formData.deliverables}
                onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                placeholder="What should the researcher provide at the end?"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#1e293b] mb-2">Deadline (Optional)</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1e293b] mb-2">Budget Range</label>
                <input
                  type="text"
                  value={formData.budget_range}
                  onChange={(e) => setFormData({ ...formData, budget_range: e.target.value })}
                  className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                  placeholder="e.g. $500 - $1,000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e293b] mb-2">Skills Required (comma separated)</label>
              <input
                type="text"
                value={formData.skills_required}
                onChange={(e) => setFormData({ ...formData, skills_required: e.target.value })}
                className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                placeholder="e.g. Machine Learning, Python, Bioinformatics"
              />
            </div>

            <div className="flex items-center gap-2 pt-4">
              <input type="checkbox" required className="w-4 h-4 accent-[#2d5d67]" />
              <label className="text-sm text-[#64748b]">
                I confirm that this project involves confidential collaboration and adheres to the academic integrity policy.
              </label>
            </div>

            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 text-[#64748b] hover:text-[#1e293b]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#2d5d67] text-white px-8 py-3 rounded-md font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                {loading ? "Posting..." : "Post Project"}
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
