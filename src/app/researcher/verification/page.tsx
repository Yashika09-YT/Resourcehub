"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  FileText,
  GraduationCap,
  BookOpen,
  Shield,
  Camera,
  Link as LinkIcon
} from "lucide-react";

const verificationSteps = [
  { id: 1, title: "Identity Verification", status: "completed", icon: Camera },
  { id: 2, title: "Education Credentials", status: "completed", icon: GraduationCap },
  { id: 3, title: "Publication Verification", status: "in-review", icon: BookOpen },
  { id: 4, title: "Expert Review", status: "pending", icon: Shield }
];

export default function VerificationPage() {
  const [formData, setFormData] = useState({
    publications: "",
    researchAreas: "",
    additionalInfo: ""
  });
  
  const [uploadedFiles, setUploadedFiles] = useState({
    id: null as File | null,
    degree: null as File | null,
    cv: null as File | null
  });

  const handleFileUpload = (type: keyof typeof uploadedFiles) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFiles({ ...uploadedFiles, [type]: e.target.files[0] });
    }
  };

  const completedSteps = verificationSteps.filter(step => step.status === 'completed').length;
  const progressPercentage = (completedSteps / verificationSteps.length) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Researcher Verification</h1>
        <p className="text-gray-600 mt-1">
          Complete your verification to access premium projects and build trust with clients.
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5 text-indigo-600" />
            Verification Progress
          </CardTitle>
          <CardDescription>
            {completedSteps} of {verificationSteps.length} steps completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={progressPercentage} className="w-full" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {verificationSteps.map((step) => (
                <div key={step.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <div className={`p-2 rounded-full ${
                    step.status === 'completed' ? 'bg-green-100' :
                    step.status === 'in-review' ? 'bg-yellow-100' : 'bg-gray-100'
                  }`}>
                    <step.icon className={`h-4 w-4 ${
                      step.status === 'completed' ? 'text-green-600' :
                      step.status === 'in-review' ? 'text-yellow-600' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{step.title}</div>
                    <Badge 
                      variant={
                        step.status === 'completed' ? 'default' :
                        step.status === 'in-review' ? 'secondary' : 'outline'
                      }
                      className="text-xs"
                    >
                      {step.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {step.status === 'in-review' && <Clock className="w-3 h-3 mr-1" />}
                      {step.status === 'pending' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {step.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Document Upload</CardTitle>
          <CardDescription>
            Upload required documents for verification. All files are encrypted and secure.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* ID Upload */}
          <div>
            <Label className="flex items-center mb-2">
              <Camera className="mr-2 h-4 w-4" />
              Government-issued ID
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {uploadedFiles.id ? (
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>{uploadedFiles.id.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload a clear photo of your passport, driver's license, or national ID
                  </p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload('id')}
                    className="hidden"
                    id="id-upload"
                  />
                  <Label htmlFor="id-upload" className="cursor-pointer">
                    <Button variant="outline" size="sm">Choose File</Button>
                  </Label>
                </>
              )}
            </div>
          </div>

          {/* Degree Upload */}
          <div>
            <Label className="flex items-center mb-2">
              <GraduationCap className="mr-2 h-4 w-4" />
              Highest Degree Certificate
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {uploadedFiles.degree ? (
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>{uploadedFiles.degree.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload your PhD, Master's, or Bachelor's degree certificate
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload('degree')}
                    className="hidden"
                    id="degree-upload"
                  />
                  <Label htmlFor="degree-upload" className="cursor-pointer">
                    <Button variant="outline" size="sm">Choose File</Button>
                  </Label>
                </>
              )}
            </div>
          </div>

          {/* CV Upload */}
          <div>
            <Label className="flex items-center mb-2">
              <FileText className="mr-2 h-4 w-4" />
              Academic CV/Resume
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {uploadedFiles.cv ? (
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>{uploadedFiles.cv.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload your current academic CV or professional resume
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload('cv')}
                    className="hidden"
                    id="cv-upload"
                  />
                  <Label htmlFor="cv-upload" className="cursor-pointer">
                    <Button variant="outline" size="sm">Choose File</Button>
                  </Label>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Publication Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookOpen className="mr-2 h-5 w-5" />
            Research Publications
          </CardTitle>
          <CardDescription>
            Provide links to your published research work for verification
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="publications">Publication Links</Label>
            <Textarea
              id="publications"
              value={formData.publications}
              onChange={(e) => setFormData({ ...formData, publications: e.target.value })}
              placeholder="Enter URLs to your publications (Google Scholar, PubMed, ResearchGate, etc.)&#10;One link per line"
              className="mt-1"
              rows={4}
            />
            <p className="text-sm text-gray-500 mt-1">
              Include DOI links, Google Scholar profile, or institutional repository links
            </p>
          </div>

          <div>
            <Label htmlFor="researchAreas">Primary Research Areas</Label>
            <Input
              id="researchAreas"
              value={formData.researchAreas}
              onChange={(e) => setFormData({ ...formData, researchAreas: e.target.value })}
              placeholder="e.g., Machine Learning, Bioinformatics, Quantum Computing"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="additionalInfo">Additional Information</Label>
            <Textarea
              id="additionalInfo"
              value={formData.additionalInfo}
              onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
              placeholder="Any additional information that supports your expertise (awards, patents, notable projects, etc.)"
              className="mt-1"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Verification Benefits */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Verification Benefits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
            <div>
              <h4 className="font-medium mb-1">✓ Premium Project Access</h4>
              <p>Get invited to high-value, exclusive research projects</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Higher Visibility</h4>
              <p>Verified badge increases your profile visibility by 300%</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Trust & Credibility</h4>
              <p>Clients prefer verified researchers for sensitive projects</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Priority Support</h4>
              <p>Get faster response times and dedicated account management</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button size="lg" className="px-8">
          <Shield className="mr-2 h-4 w-4" />
          Submit for Verification
        </Button>
      </div>
    </div>
  );
}