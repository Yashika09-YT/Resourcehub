"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Download,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const earningsData = {
  totalEarnings: 125000,
  thisMonth: 15000,
  pendingPayments: 8500,
  platformCommission: 10, // 10%
  availableForWithdrawal: 112500
};

const paymentHistory = [
  {
    id: 1,
    project: "AI-Powered Drug Discovery Algorithm",
    client: "BN-4521",
    amount: 6000,
    commission: 600,
    netAmount: 5400,
    status: "paid",
    date: "2024-01-15",
    milestone: "Research & Planning Phase"
  },
  {
    id: 2,
    project: "Quantum Computing Research",
    client: "BN-7832",
    amount: 4500,
    commission: 450,
    netAmount: 4050,
    status: "pending",
    date: "2024-01-20",
    milestone: "Algorithm Development"
  },
  {
    id: 3,
    project: "Sustainable Supply Chain Optimization",
    client: "BN-2156",
    amount: 4000,
    commission: 400,
    netAmount: 3600,
    status: "processing",
    date: "2024-01-18",
    milestone: "Final Deliverables"
  }
];

const monthlyEarnings = [
  { month: "Oct 2023", amount: 8500 },
  { month: "Nov 2023", amount: 12000 },
  { month: "Dec 2023", amount: 18500 },
  { month: "Jan 2024", amount: 15000 }
];

export default function ResearcherEarningsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Earnings</h1>
          <p className="text-gray-600 mt-1">Track your payments, commissions, and withdrawal history.</p>
        </div>
        <div className="space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Tax Documents
          </Button>
          <Button>
            <CreditCard className="mr-2 h-4 w-4" />
            Withdraw Funds
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${earningsData.totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Lifetime earnings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${earningsData.thisMonth.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +25% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${earningsData.pendingPayments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              2 payments processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${earningsData.availableForWithdrawal.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Ready for withdrawal
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Commission Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800">Platform Commission</CardTitle>
          <CardDescription className="text-blue-700">
            Understanding our fee structure
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Current Rate: {earningsData.platformCommission}%</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Competitive industry-standard rate</li>
                <li>• Includes payment processing and security</li>
                <li>• No hidden fees or additional charges</li>
                <li>• Transparent breakdown on every payment</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">What's Included:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Secure escrow protection</li>
                <li>• Dispute resolution support</li>
                <li>• Payment processing & transfers</li>
                <li>• Platform maintenance & features</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Earnings Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Earnings Trend</CardTitle>
          <CardDescription>Your earnings over the last 4 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyEarnings.map((month, index) => (
              <div key={month.month} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">{month.month}</span>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(month.amount / 20000) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-16 text-right">
                    ${month.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Recent payments and their status</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Filter by Date
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paymentHistory.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{payment.project}</h4>
                  <p className="text-sm text-gray-600">{payment.milestone}</p>
                  <p className="text-xs text-gray-500">Client: {payment.client} • {payment.date}</p>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-semibold text-gray-900">
                    ${payment.netAmount.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    Gross: ${payment.amount.toLocaleString()} - Commission: ${payment.commission.toLocaleString()}
                  </div>
                  <Badge 
                    variant={
                      payment.status === 'paid' ? 'default' :
                      payment.status === 'processing' ? 'secondary' : 'outline'
                    }
                    className="text-xs"
                  >
                    {payment.status === 'paid' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {payment.status === 'processing' && <Clock className="w-3 h-3 mr-1" />}
                    {payment.status === 'pending' && <AlertCircle className="w-3 h-3 mr-1" />}
                    {payment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Withdrawal Info */}
      <Card>
        <CardHeader>
          <CardTitle>Withdrawal Information</CardTitle>
          <CardDescription>How and when you can withdraw your earnings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Withdrawal Schedule</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Weekly withdrawals available</li>
                <li>• Minimum withdrawal: $100</li>
                <li>• Processing time: 2-3 business days</li>
                <li>• Direct deposit to your bank account</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Payment Methods</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Bank transfer (ACH) - Free</li>
                <li>• Wire transfer - $25 fee</li>
                <li>• PayPal - 2% fee</li>
                <li>• Cryptocurrency - Coming soon</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}