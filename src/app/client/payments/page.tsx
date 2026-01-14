"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  DollarSign, 
  Shield, 
  Clock, 
  CheckCircle, 
  CreditCard,
  Lock,
  AlertCircle,
  Download
} from "lucide-react";

const escrowProjects = [
  {
    id: 1,
    title: "AI-Powered Drug Discovery Algorithm",
    researcher: "RM-8421",
    totalAmount: 18000,
    deposited: 18000,
    released: 0,
    status: "active",
    milestones: [
      { id: 1, title: "Research & Planning", amount: 6000, status: "completed", dueDate: "2024-01-15" },
      { id: 2, title: "Algorithm Development", amount: 8000, status: "in-progress", dueDate: "2024-02-15" },
      { id: 3, title: "Testing & Documentation", amount: 4000, status: "pending", dueDate: "2024-03-15" }
    ]
  },
  {
    id: 2,
    title: "Sustainable Supply Chain Optimization",
    researcher: "RM-9234",
    totalAmount: 12000,
    deposited: 12000,
    released: 4000,
    status: "active",
    milestones: [
      { id: 1, title: "Current State Analysis", amount: 4000, status: "completed", dueDate: "2024-01-10" },
      { id: 2, title: "Optimization Strategy", amount: 5000, status: "in-progress", dueDate: "2024-02-10" },
      { id: 3, title: "Implementation Plan", amount: 3000, status: "pending", dueDate: "2024-02-28" }
    ]
  }
];

export default function ClientPaymentsPage() {
  const [selectedProject, setSelectedProject] = useState<typeof escrowProjects[0] | null>(null);
  const [depositAmount, setDepositAmount] = useState("");

  const handleReleaseFunds = (projectId: number, milestoneId: number) => {
    console.log(`Releasing funds for project ${projectId}, milestone ${milestoneId}`);
    // In real app, this would call API to release escrow funds
  };

  const handleDepositFunds = () => {
    console.log(`Depositing $${depositAmount} for project ${selectedProject?.id}`);
    // In real app, this would process payment
  };

  const totalInEscrow = escrowProjects.reduce((sum, project) => sum + (project.deposited - project.released), 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments & Escrow</h1>
          <p className="text-gray-600 mt-1">Manage your project payments and escrow funds securely.</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download Statements
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total in Escrow</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInEscrow.toLocaleString('en-US')}</div>
            <p className="text-xs text-muted-foreground">
              Across {escrowProjects.length} active projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Funds Released</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${escrowProjects.reduce((sum, project) => sum + project.released, 0).toLocaleString('en-US')}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Releases</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Milestones awaiting approval
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Escrow Protection Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center text-blue-800">
            <Shield className="mr-2 h-5 w-5" />
            Escrow Protection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <h4 className="font-medium mb-1">✓ Secure Fund Holding</h4>
              <p>Your funds are held securely until milestones are completed</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Milestone-Based Release</h4>
              <p>Release payments only when you're satisfied with deliverables</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Dispute Resolution</h4>
              <p>Our team mediates any payment disputes fairly</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">✓ Full Transparency</h4>
              <p>Track every transaction with detailed records</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Projects */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Active Projects</h2>
        
        {escrowProjects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription>Researcher: {project.researcher}</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    ${project.totalAmount.toLocaleString('en-US')}
                  </div>
                  <Badge variant="secondary">{project.status}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Escrow Summary */}
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-900">
                    ${project.deposited.toLocaleString('en-US')}
                  </div>
                  <div className="text-sm text-gray-600">Deposited</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">
                    ${project.released.toLocaleString('en-US')}
                  </div>
                  <div className="text-sm text-gray-600">Released</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-blue-600">
                    ${(project.deposited - project.released).toLocaleString('en-US')}
                  </div>
                  <div className="text-sm text-gray-600">In Escrow</div>
                </div>
              </div>

              {/* Milestones */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Project Milestones</h4>
                {project.milestones.map((milestone) => (
                  <div key={milestone.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">{milestone.title}</h5>
                      <p className="text-sm text-gray-600">
                        Due: {new Date(milestone.dueDate).toLocaleDateString('en-US')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-semibold">${milestone.amount.toLocaleString('en-US')}</div>
                        <Badge 
                          variant={
                            milestone.status === 'completed' ? 'default' :
                            milestone.status === 'in-progress' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          {milestone.status}
                        </Badge>
                      </div>
                      {milestone.status === 'completed' && (
                        <Button 
                          size="sm"
                          onClick={() => handleReleaseFunds(project.id, milestone.id)}
                        >
                          Release Funds
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline"
                      onClick={() => setSelectedProject(project)}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Add Funds
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Funds to Escrow</DialogTitle>
                      <DialogDescription>
                        Deposit additional funds for {project.title}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="amount">Amount to Deposit</Label>
                        <div className="relative mt-1">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="amount"
                            type="number"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(e.target.value)}
                            placeholder="5000"
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex items-start">
                          <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 mr-2" />
                          <div className="text-sm text-yellow-700">
                            <p className="font-medium">Escrow Protection</p>
                            <p>Funds will be held securely until you approve milestone completion.</p>
                          </div>
                        </div>
                      </div>
                      <Button onClick={handleDepositFunds} className="w-full">
                        <Lock className="mr-2 h-4 w-4" />
                        Deposit to Escrow
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="text-sm text-gray-500">
                  Platform fee: 3% • Processed securely by Stripe
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}