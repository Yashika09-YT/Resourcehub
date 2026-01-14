"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockProjects } from "@/lib/mock-data";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { 
  DollarSign, 
  Clock, 
  FileText, 
  Send, 
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

export default function BidPage() {
  const params = useParams();
  const projectId = parseInt(params.id as string);
  const project = mockProjects.find(p => p.id === projectId);
  
  const [bidData, setBidData] = useState({
    proposedFee: "",
    timeline: "",
    coverLetter: "",
    deliveryMethod: "milestone"
  });
  
  const [submitted, setSubmitted] = useState(false);

  if (!project) {
    return <div>Project not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting bid:", bidData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Proposal Submitted Successfully!</h1>
            <p className="text-gray-600 mb-8">
              Your proposal has been sent to the client. You'll be notified if they're interested in moving forward.
            </p>
            <div className="space-x-4">
              <Button asChild>
                <Link href="/researcher/dashboard">Go to Dashboard</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/projects">Browse More Projects</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href={`/projects/${project.id}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Project
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription>Project Summary</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Budget Range</h4>
                  <div className="flex items-center text-green-600">
                    <DollarSign className="h-4 w-4 mr-1" />
                    ${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Deadline</h4>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    {new Date(project.deadline).toLocaleDateString()}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Client</h4>
                  <p className="text-gray-600">{project.client}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Competition</h4>
                  <p className="text-gray-600">{project.proposals} proposals submitted</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bid Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="mr-2 h-5 w-5" />
                  Submit Your Proposal
                </CardTitle>
                <CardDescription>
                  Craft a compelling proposal that showcases your expertise and approach
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Proposed Fee */}
                  <div>
                    <Label htmlFor="proposedFee">Proposed Fee *</Label>
                    <div className="relative mt-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="proposedFee"
                        type="number"
                        required
                        value={bidData.proposedFee}
                        onChange={(e) => setBidData({ ...bidData, proposedFee: e.target.value })}
                        placeholder="15000"
                        className="pl-10"
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Recommended range: ${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}
                    </p>
                  </div>

                  {/* Timeline */}
                  <div>
                    <Label htmlFor="timeline">Proposed Timeline *</Label>
                    <Select value={bidData.timeline} onValueChange={(value) => setBidData({ ...bidData, timeline: value })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                        <SelectItem value="3-4-weeks">3-4 weeks</SelectItem>
                        <SelectItem value="1-2-months">1-2 months</SelectItem>
                        <SelectItem value="2-3-months">2-3 months</SelectItem>
                        <SelectItem value="3-6-months">3-6 months</SelectItem>
                        <SelectItem value="6-months-plus">6+ months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Delivery Method */}
                  <div>
                    <Label>Delivery Method</Label>
                    <Select value={bidData.deliveryMethod} onValueChange={(value) => setBidData({ ...bidData, deliveryMethod: value })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="milestone">Milestone-based delivery</SelectItem>
                        <SelectItem value="final">Final delivery</SelectItem>
                        <SelectItem value="weekly">Weekly updates</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Cover Letter */}
                  <div>
                    <Label htmlFor="coverLetter">Cover Letter *</Label>
                    <Textarea
                      id="coverLetter"
                      required
                      value={bidData.coverLetter}
                      onChange={(e) => setBidData({ ...bidData, coverLetter: e.target.value })}
                      placeholder="Explain your approach, relevant experience, and why you're the best fit for this project..."
                      className="mt-1 min-h-[200px]"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Tip: Mention specific experience with the required skills and similar projects
                    </p>
                  </div>

                  {/* Auto-shown Skills */}
                  <div>
                    <Label>Your Matching Skills</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.skills.slice(0, 4).map((skill) => (
                        <Badge key={skill} className="bg-green-100 text-green-700">
                          ✓ {skill}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Based on your profile, you have expertise in these required skills
                    </p>
                  </div>

                  {/* Warning */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
                      <div>
                        <h4 className="font-medium text-yellow-800">Important Reminders</h4>
                        <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                          <li>• Be realistic with your timeline and budget</li>
                          <li>• Highlight relevant experience and past successes</li>
                          <li>• Ask clarifying questions if needed</li>
                          <li>• Proposals cannot be edited after submission</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full" size="lg">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Proposal
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}