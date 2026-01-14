"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { mockResearchers } from "@/lib/mock-data";
import { 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  Target, 
  Package, 
  Shield, 
  Calendar as CalendarIcon,
  Upload,
  X,
  Star,
  CheckCircle
} from "lucide-react";
import { format } from "date-fns";

const steps = [
  { id: 1, title: "Project Basics", icon: FileText },
  { id: 2, title: "Requirements", icon: Target },
  { id: 3, title: "Deliverables & Budget", icon: Package },
  { id: 4, title: "Confidentiality", icon: Shield },
];

const skillOptions = [
  "Machine Learning", "Data Science", "Artificial Intelligence", "Bioinformatics",
  "Drug Discovery", "Sustainability", "Supply Chain", "Operations Research",
  "Quantum Computing", "Blockchain", "IoT", "Robotics", "Computer Vision",
  "Natural Language Processing", "Deep Learning", "Statistics", "Python",
  "R", "MATLAB", "TensorFlow", "PyTorch"
];

export default function PostProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    shortIntro: "",
    description: "",
    skills: [] as string[],
    deliverables: "",
    deadline: undefined as Date | undefined,
    budget: [15000],
    confidential: false,
    files: [] as File[]
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit form
      console.log("Submitting project:", formData);
      setCurrentStep(5); // Show confirmation
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, files: Array.from(e.target.files) });
    }
  };

  if (currentStep === 5) {
    // Confirmation page with AI recommendations
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Posted Successfully!</h1>
          <p className="text-gray-600">Your project is now live and researchers can start submitting proposals.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 AI Recommended Researchers</CardTitle>
            <CardDescription>
              Based on your project requirements, here are the best matches from our verified researcher network.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockResearchers.slice(0, 5).map((researcher, index) => (
                <div key={researcher.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-indigo-600">#{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{researcher.name}</h3>
                      <p className="text-sm text-gray-600">{researcher.title}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 ml-1">{researcher.rating}</span>
                        </div>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm text-gray-600">{researcher.reviews} reviews</span>
                        {researcher.verified && (
                          <>
                            <span className="text-gray-300">•</span>
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">${researcher.hourlyRate}/hr</div>
                    <Button size="sm" className="mt-2">Invite to Bid</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button asChild>
            <a href="/client/dashboard">Go to Dashboard</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step.id 
                ? 'bg-indigo-600 border-indigo-600 text-white' 
                : 'border-gray-300 text-gray-400'
            }`}>
              <step.icon className="h-5 w-5" />
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${
                currentStep >= step.id ? 'text-indigo-600' : 'text-gray-400'
              }`}>
                Step {step.id}
              </p>
              <p className={`text-xs ${
                currentStep >= step.id ? 'text-gray-900' : 'text-gray-400'
              }`}>
                {step.title}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-16 h-0.5 ml-4 ${
                currentStep > step.id ? 'bg-indigo-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>
            {currentStep === 1 && "Tell us about your project in a few words"}
            {currentStep === 2 && "Describe your requirements and needed skills"}
            {currentStep === 3 && "Define deliverables, timeline, and budget"}
            {currentStep === 4 && "Set confidentiality and upload files"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Project Basics */}
          {currentStep === 1 && (
            <>
              <div>
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., AI-Powered Drug Discovery Algorithm"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="shortIntro">Short Introduction *</Label>
                <Textarea
                  id="shortIntro"
                  value={formData.shortIntro}
                  onChange={(e) => setFormData({ ...formData, shortIntro: e.target.value })}
                  placeholder="Brief overview of what you need (2-3 sentences)"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </>
          )}

          {/* Step 2: Requirements */}
          {currentStep === 2 && (
            <>
              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide detailed requirements, methodology preferences, expected outcomes..."
                  className="mt-1"
                  rows={6}
                />
              </div>
              <div>
                <Label>Required Skills *</Label>
                <div className="mt-2 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1">
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-2 text-gray-500 hover:text-gray-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions.filter(skill => !formData.skills.includes(skill)).slice(0, 10).map((skill) => (
                      <button
                        key={skill}
                        onClick={() => addSkill(skill)}
                        className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                      >
                        + {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 3: Deliverables & Budget */}
          {currentStep === 3 && (
            <>
              <div>
                <Label htmlFor="deliverables">Expected Deliverables *</Label>
                <Textarea
                  id="deliverables"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
                  placeholder="List what you expect to receive (reports, code, data, presentations...)"
                  className="mt-1"
                  rows={4}
                />
              </div>
              <div>
                <Label>Project Deadline *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal mt-1">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.deadline ? format(formData.deadline, "PPP") : "Select deadline"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.deadline}
                      onSelect={(date) => setFormData({ ...formData, deadline: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label>Budget Range: ${formData.budget[0].toLocaleString()}</Label>
                <Slider
                  value={formData.budget}
                  onValueChange={(value) => setFormData({ ...formData, budget: value })}
                  max={100000}
                  min={1000}
                  step={1000}
                  className="mt-2"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>$1,000</span>
                  <span>$100,000+</span>
                </div>
              </div>
            </>
          )}

          {/* Step 4: Confidentiality */}
          {currentStep === 4 && (
            <>
              <div className="flex items-center space-x-2">
                <input
                  id="confidential"
                  type="checkbox"
                  checked={formData.confidential}
                  onChange={(e) => setFormData({ ...formData, confidential: e.target.checked })}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <Label htmlFor="confidential">This project requires confidentiality (NDA)</Label>
              </div>
              <div>
                <Label>Upload Project Files (Optional)</Label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload relevant documents, specifications, or reference materials
                  </p>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Label htmlFor="file-upload" className="cursor-pointer">
                    <Button variant="outline" size="sm">Choose Files</Button>
                  </Label>
                  {formData.files.length > 0 && (
                    <div className="mt-3 text-left">
                      {formData.files.map((file, index) => (
                        <div key={index} className="text-sm text-gray-600">
                          📄 {file.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button onClick={handleNext}>
          {currentStep === steps.length ? "Post Project" : "Next"}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}