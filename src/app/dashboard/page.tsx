"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/Footer";
import { getAnonymizedName } from "@/lib/utils";
import { Plus, Briefcase, FileText, CheckCircle, Clock } from "lucide-react";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [bids, setBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/");
      return;
    }

    if (user) {
      fetchData();
    }
  }, [user, authLoading, router]);

  const fetchData = async () => {
    setLoading(true);
    
    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user?.id)
      .single();
    
    setProfile(profileData);

    if (profileData?.role === "client") {
      // Fetch client's projects
      const { data: projectData } = await supabase
        .from("projects")
        .select("*, bids(count)")
        .eq("client_id", user?.id)
        .order("created_at", { ascending: false });
      setProjects(projectData || []);
    } else if (profileData?.role === "freelancer") {
      // Fetch freelancer's bids
      const { data: bidData } = await supabase
        .from("bids")
        .select("*, projects(*)")
        .eq("freelancer_id", user?.id)
        .order("created_at", { ascending: false });
      setBids(bidData || []);
    }

    setLoading(false);
  };

  if (authLoading || loading) return <div className="min-min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1e3a8a]">
              Welcome back, {profile?.full_name} 
              <span className="ml-2 text-sm font-normal text-[#64748b] bg-[#e2e8f0] px-2 py-1 rounded">
                {getAnonymizedName(profile?.full_name, profile?.role)}
              </span>
            </h1>
            <p className="text-[#64748b]">Manage your research projects and collaborations</p>
          </div>
          
          {profile?.role === "client" ? (
            <button 
              onClick={() => router.push("/projects/new")}
              className="flex items-center gap-2 bg-[#2d5d67] text-white px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              <Plus className="w-5 h-5" />
              Post a New Project
            </button>
          ) : (
            <button 
              onClick={() => router.push("/projects")}
              className="flex items-center gap-2 bg-[#2d5d67] text-white px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              <Briefcase className="w-5 h-5" />
              Browse Projects
            </button>
          )}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-[#1e3a8a]">
                {profile?.role === "client" ? "Active Projects" : "Applied Projects"}
              </h3>
            </div>
            <p className="text-3xl font-bold text-[#1e293b]">
              {profile?.role === "client" ? projects.filter(p => p.status === 'open' || p.status === 'in_progress').length : bids.length}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-2 bg-green-50 rounded-lg text-green-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-[#1e3a8a]">Completed</h3>
            </div>
            <p className="text-3xl font-bold text-[#1e293b]">
              {profile?.role === "client" ? projects.filter(p => p.status === 'completed').length : bids.filter(b => b.status === 'accepted').length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-[#1e3a8a]">Pending</h3>
            </div>
            <p className="text-3xl font-bold text-[#1e293b]">
              {profile?.role === "client" ? projects.filter(p => p.status === 'open').length : bids.filter(b => b.status === 'pending').length}
            </p>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-lg shadow-sm border border-[#e2e8f0] overflow-hidden">
          <div className="p-6 border-b border-[#e2e8f0]">
            <h2 className="text-lg font-bold text-[#1e3a8a]">
              {profile?.role === "client" ? "My Projects" : "My Bids"}
            </h2>
          </div>
          <div className="divide-y divide-[#e2e8f0]">
            {profile?.role === "client" ? (
              projects.length > 0 ? (
                projects.map((project) => (
                  <div key={project.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => router.push(`/projects/${project.id}`)}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-[#1e293b] mb-1">{project.title}</h3>
                        <p className="text-sm text-[#64748b] line-clamp-2 mb-2">{project.description}</p>
                        <div className="flex gap-4 text-xs text-[#94a3b8]">
                          <span>Deadline: {project.deadline || 'N/A'}</span>
                          <span>Budget: {project.budget_range || 'N/A'}</span>
                          <span>Bids: {project.bids?.[0]?.count || 0}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        project.status === 'open' ? 'bg-green-100 text-green-700' : 
                        project.status === 'in_progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-[#64748b]">No projects posted yet.</div>
              )
            ) : (
              bids.length > 0 ? (
                bids.map((bid) => (
                  <div key={bid.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => router.push(`/projects/${bid.project_id}`)}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-[#1e293b] mb-1">{bid.projects?.title}</h3>
                        <p className="text-sm text-[#64748b] mb-2">My Bid: ${bid.proposed_fee} • {bid.proposed_timeline}</p>
                        <div className="flex gap-4 text-xs text-[#94a3b8]">
                          <span>Applied on: {new Date(bid.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        bid.status === 'pending' ? 'bg-orange-100 text-orange-700' : 
                        bid.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {bid.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-[#64748b]">No bids submitted yet.</div>
              )
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
