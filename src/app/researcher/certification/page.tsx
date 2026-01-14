"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Award, 
  BookOpen, 
  Clock, 
  CheckCircle,
  Play,
  FileText,
  Star,
  Trophy,
  Target,
  Zap
} from "lucide-react";

const certificationPrograms = [
  {
    id: 1,
    title: "Research Methodology Certification",
    description: "Master advanced research methodologies and best practices",
    duration: "4 weeks",
    modules: 8,
    difficulty: "Intermediate",
    progress: 75,
    status: "in-progress",
    benefits: ["Higher project visibility", "Premium client access", "Research methodology badge"]
  },
  {
    id: 2,
    title: "AI & Machine Learning Specialist",
    description: "Comprehensive certification in AI/ML research applications",
    duration: "6 weeks",
    modules: 12,
    difficulty: "Advanced",
    progress: 0,
    status: "available",
    benefits: ["AI specialist badge", "Priority for AI projects", "Expert network access"]
  },
  {
    id: 3,
    title: "Academic Writing Excellence",
    description: "Perfect your academic writing and publication skills",
    duration: "3 weeks",
    modules: 6,
    difficulty: "Beginner",
    progress: 100,
    status: "completed",
    benefits: ["Writing excellence badge", "Publication support", "Editor network access"]
  },
  {
    id: 4,
    title: "Research Ethics & Integrity",
    description: "Essential training in research ethics and academic integrity",
    duration: "2 weeks",
    modules: 4,
    difficulty: "Beginner",
    progress: 0,
    status: "required",
    benefits: ["Ethics certification", "Compliance badge", "Institutional trust"]
  }
];

const achievements = [
  { title: "First Certification", description: "Complete your first certification program", earned: true },
  { title: "Research Expert", description: "Complete 3 certification programs", earned: false },
  { title: "Top Performer", description: "Score 95%+ on all exams", earned: true },
  { title: "Knowledge Sharer", description: "Help 5 other researchers", earned: false }
];

export default function CertificationPage() {
  const [selectedProgram, setSelectedProgram] = useState<typeof certificationPrograms[0] | null>(null);

  const completedCertifications = certificationPrograms.filter(p => p.status === 'completed').length;
  const inProgressCertifications = certificationPrograms.filter(p => p.status === 'in-progress').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Certification Programs</h1>
        <p className="text-gray-600 mt-1">
          Enhance your expertise and credibility with our specialized certification programs.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCertifications}</div>
            <p className="text-xs text-muted-foreground">
              Certifications earned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCertifications}</div>
            <p className="text-xs text-muted-foreground">
              Currently studying
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">
              Exam performance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{achievements.filter(a => a.earned).length}</div>
            <p className="text-xs text-muted-foreground">
              Badges earned
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Certification Programs */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Available Programs</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certificationPrograms.map((program) => (
            <Card key={program.id} className={`${
              program.status === 'required' ? 'border-red-200 bg-red-50' :
              program.status === 'completed' ? 'border-green-200 bg-green-50' :
              program.status === 'in-progress' ? 'border-blue-200 bg-blue-50' : ''
            }`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{program.title}</CardTitle>
                    <CardDescription className="mt-1">{program.description}</CardDescription>
                  </div>
                  <Badge 
                    variant={
                      program.status === 'completed' ? 'default' :
                      program.status === 'in-progress' ? 'secondary' :
                      program.status === 'required' ? 'destructive' : 'outline'
                    }
                  >
                    {program.status === 'required' ? 'Required' : program.status.replace('-', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Program Details */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-gray-900">{program.duration}</div>
                    <div className="text-gray-500">Duration</div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{program.modules} modules</div>
                    <div className="text-gray-500">Content</div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{program.difficulty}</div>
                    <div className="text-gray-500">Level</div>
                  </div>
                </div>

                {/* Progress */}
                {program.status === 'in-progress' && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{program.progress}%</span>
                    </div>
                    <Progress value={program.progress} className="w-full" />
                  </div>
                )}

                {/* Benefits */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Benefits:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {program.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  {program.status === 'completed' && (
                    <Button variant="outline" className="w-full">
                      <FileText className="mr-2 h-4 w-4" />
                      View Certificate
                    </Button>
                  )}
                  {program.status === 'in-progress' && (
                    <Button className="w-full">
                      <Play className="mr-2 h-4 w-4" />
                      Continue Learning
                    </Button>
                  )}
                  {program.status === 'available' && (
                    <Button variant="outline" className="w-full">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Start Program
                    </Button>
                  )}
                  {program.status === 'required' && (
                    <Button className="w-full">
                      <Target className="mr-2 h-4 w-4" />
                      Begin Required Training
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="mr-2 h-5 w-5 text-yellow-600" />
            Achievements
          </CardTitle>
          <CardDescription>
            Unlock badges and recognition for your learning milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div key={index} className={`flex items-center space-x-3 p-4 rounded-lg border ${
                achievement.earned ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
              }`}>
                <div className={`p-2 rounded-full ${
                  achievement.earned ? 'bg-yellow-100' : 'bg-gray-100'
                }`}>
                  <Trophy className={`h-5 w-5 ${
                    achievement.earned ? 'text-yellow-600' : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <h4 className={`font-medium ${
                    achievement.earned ? 'text-yellow-800' : 'text-gray-600'
                  }`}>
                    {achievement.title}
                  </h4>
                  <p className={`text-sm ${
                    achievement.earned ? 'text-yellow-700' : 'text-gray-500'
                  }`}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.earned && (
                  <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certificate Preview */}
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center text-indigo-800">
            <Zap className="mr-2 h-5 w-5" />
            Certificate Preview
          </CardTitle>
          <CardDescription className="text-indigo-700">
            See what your certificates will look like
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white p-8 rounded-lg border-2 border-indigo-200 text-center">
            <div className="mb-4">
              <Award className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Certificate of Completion</h3>
              <p className="text-gray-600 mt-2">This certifies that</p>
              <p className="text-xl font-semibold text-indigo-600 mt-1">Your Name</p>
              <p className="text-gray-600 mt-2">has successfully completed</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">Research Methodology Certification</p>
              <p className="text-gray-600 mt-4">Issued by ResearchHub • January 2024</p>
            </div>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span>Certificate ID: RH-2024-001</span>
              <span>•</span>
              <span>Blockchain Verified</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}