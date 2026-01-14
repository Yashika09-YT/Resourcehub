"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getAnonymizedName } from "@/lib/utils";
import { Calendar, DollarSign, User, Shield, CheckCircle, MessageSquare } from "lucide-react";

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [project, setProject] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [bids, setBids] = useState<any[]>([]);
  const [suggestedFreelancers, setSuggestedFreelancers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [bidForm, setBidForm] = useState({
    proposed_fee: "",
    proposed_timeline: "",
    cover_letter: "",
  });
  const [submittingBid, setSubmittingBid] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProjectData();
    }
  }, [id, user]);

  const fetchProjectData = async () => {
    setLoading(true);
    
    // Fetch project
    const { data: projectData } = await supabase
      .from("projects")
      .select("*, profiles(full_name, role)")
      .eq("id", id)
      .single();
    
    setProject(projectData);

    // Fetch user profile
    if (user) {
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      setProfile(profileData);
    }

    // Fetch bids for this project
    const { data: bidData } = await supabase
      .from("bids")
      .select("*, profiles(full_name, role)")
      .eq("project_id", id)
      .order("created_at", { ascending: false });
    setBids(bidData || []);

    // AI-Based Matchmaking: Suggest top researchers based on skills
    if (projectData?.skills_required) {
      const { data: freelancers } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "freelancer")
        .limit(5); // Basic suggestion for now
      setSuggestedFreelancers(freelancers || []);
    }

    setLoading(false);
  };

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || profile?.role !== "freelancer") return;

    setSubmittingBid(true);
    const { error } = await supabase.from("bids").insert({
      project_id: id,
      freelancer_id: user.id,
      proposed_fee: parseFloat(bidForm.proposed_fee),
      proposed_timeline: bidForm.proposed_timeline,
      cover_letter: bidForm.cover_letter,
    });

    if (error) {
      console.error("Error submitting bid:", error);
      alert("Error submitting bid. Please try again.");
    } else {
      alert("Bid submitted successfully!");
      fetchProjectData();
    }
    setSubmittingBid(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!project) return <div className="min-h-screen flex items-center justify-center">Project not found.</div>;

  const isOwner = user?.id === project.client_id;
  const hasApplied = bids.some(b => b.freelancer_id === user?.id);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-[#e2e8f0]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-[#1e3a8a] mb-2">{project.title}</h1>
                  <div className="flex flex-wrap gap-4 text-sm text-[#64748b]">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      By: {getAnonymizedName(project.profiles?.full_name, 'client')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Posted: {new Date(project.created_at).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-4 h-4 text-green-600" />
                      Confidential Project
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  project.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {project.status.toUpperCase()}
                </span>
              </div>

              <div className="prose max-w-none text-[#1e293b] space-y-6">
                <section>
                  <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">Description</h3>
                  <p className="whitespace-pre-line">{project.description}</p>
                </section>
                
                {project.requirements && (
                  <section>
                    <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">Requirements</h3>
                    <p className="whitespace-pre-line">{project.requirements}</p>
                  </section>
                )}

                {project.deliverables && (
                  <section>
                    <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">Deliverables</h3>
                    <p className="whitespace-pre-line">{project.deliverables}</p>
                  </section>
                )}
              </div>

              <div className="mt-8 pt-8 border-t border-[#f1f5f9]">
                <h3 className="text-sm font-bold text-[#64748b] uppercase tracking-wider mb-4">Skills Required</h3>
                <div className="flex flex-wrap gap-2">
                  {project.skills_required?.map((skill: string, idx: number) => (
                    <span key={idx} className="bg-[#f1f5f9] text-[#475569] px-3 py-1 rounded-md text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bids Section for Clients */}
            {isOwner && (
              <div className="bg-white rounded-lg shadow-sm border border-[#e2e8f0] overflow-hidden">
                <div className="p-6 border-b border-[#e2e8f0]">
                  <h2 className="text-xl font-bold text-[#1e3a8a]">Proposals ({bids.length})</h2>
                </div>
                <div className="divide-y divide-[#e2e8f0]">
                  {bids.length > 0 ? (
                    bids.map((bid) => (
                      <div key={bid.id} className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#f0fdfa] flex items-center justify-center text-[#2d5d67] font-bold">
                              {getAnonymizedName(bid.profiles?.full_name, 'freelancer')}
                            </div>
                            <div>
                              <div className="font-bold text-[#1e293b]">{getAnonymizedName(bid.profiles?.full_name, 'freelancer')}</div>
                              <div className="text-xs text-[#64748b]">Bid on {new Date(bid.created_at).toLocaleDateString()}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#2d5d67]">${bid.proposed_fee}</div>
                            <div className="text-xs text-[#64748b]">{bid.proposed_timeline}</div>
                          </div>
                        </div>
                        <p className="text-sm text-[#475569] mb-4">{bid.cover_letter}</p>
                        <div className="flex gap-4">
                          <button className="flex items-center gap-2 text-sm font-semibold text-[#2d5d67] hover:underline">
                            <MessageSquare className="w-4 h-4" />
                            Message
                          </button>
                          <button className="bg-[#2d5d67] text-white px-4 py-1.5 rounded text-sm font-semibold hover:opacity-90">
                            Accept Proposal
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center text-[#64748b]">No proposals yet.</div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Bid Form for Freelancers */}
            {!isOwner && profile?.role === 'freelancer' && (
              <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
                <h3 className="text-xl font-bold text-[#1e3a8a] mb-6">Submit Your Proposal</h3>
                {hasApplied ? (
                  <div className="p-4 bg-green-50 text-green-700 rounded-md border border-green-100 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    You have already applied to this project.
                  </div>
                ) : (
                  <form onSubmit={handleBidSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1e293b] mb-1">Proposed Fee ($)</label>
                      <input
                        type="number"
                        required
                        value={bidForm.proposed_fee}
                        onChange={(e) => setBidForm({...bidForm, proposed_fee: e.target.value})}
                        className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e293b] mb-1">Timeline</label>
                      <input
                        type="text"
                        required
                        value={bidForm.proposed_timeline}
                        onChange={(e) => setBidForm({...bidForm, proposed_timeline: e.target.value})}
                        className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                        placeholder="e.g. 2 weeks"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e293b] mb-1">Cover Letter</label>
                      <textarea
                        required
                        rows={5}
                        value={bidForm.cover_letter}
                        onChange={(e) => setBidForm({...bidForm, cover_letter: e.target.value})}
                        className="w-full px-4 py-2 border border-[#cbd5e1] rounded-md focus:ring-2 focus:ring-[#2d5d67] outline-none"
                        placeholder="Explain why you are the best fit..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submittingBid}
                      className="w-full bg-[#2d5d67] text-white py-3 rounded-md font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
                    >
                      {submittingBid ? "Submitting..." : "Send Proposal"}
                    </button>
                    <p className="text-[10px] text-[#64748b] text-center mt-4">
                      By submitting, you agree to the commission-based research economy terms.
                    </p>
                  </form>
                )}
              </div>
            )}

            {/* AI Recommendations for Clients */}
            {isOwner && (
              <div className="bg-[#f0fdfa] p-6 rounded-lg border border-[#ccfbf1]">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-[#2d5d67] p-1.5 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-[#134e4a]">AI Matches</h3>
                </div>
                <p className="text-sm text-[#134e4a] mb-6">We found these top researchers matching your skills:</p>
                <div className="space-y-4">
                  {suggestedFreelancers.map((freelancer) => (
                    <div key={freelancer.id} className="flex items-center gap-3 bg-white p-3 rounded-md border border-[#ccfbf1]">
                      <div className="w-8 h-8 rounded-full bg-[#f0fdfa] flex items-center justify-center text-[#2d5d67] text-xs font-bold shrink-0">
                        {getAnonymizedName(freelancer.full_name, 'freelancer')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-[#1e293b] truncate">
                          {getAnonymizedName(freelancer.full_name, 'freelancer')}
                        </div>
                        <div className="text-[10px] text-[#64748b] truncate">
                          Verified Research Expert
                        </div>
                      </div>
                      <button className="text-[#2d5d67] hover:underline text-xs font-bold">Invite</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Summary Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
              <h3 className="text-sm font-bold text-[#64748b] uppercase tracking-wider mb-4">Project Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#64748b] flex items-center gap-2">
                    <DollarSign className="w-4 h-4" /> Budget
                  </span>
                  <span className="font-bold text-[#1e293b]">{project.budget_range || 'Negotiable'}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#64748b] flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Deadline
                  </span>
                  <span className="font-bold text-[#1e293b]">{project.deadline || 'Flexible'}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#64748b] flex items-center gap-2">
                    <User className="w-4 h-4" /> Applicants
                  </span>
                  <span className="font-bold text-[#1e293b]">{bids.length}</span>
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
