"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Search, Bell, User } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">ResearchHub</span>
          </Link>

          {/* Center Navigation - Rounded Pill */}
          <nav className="hidden lg:flex items-center space-x-1 bg-gray-50 rounded-full px-2 py-2">
            <Link href="/how-it-works" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors">
              How it works
            </Link>
            <Link href="/find-expert" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors">
              Find Expert
            </Link>
            <Link href="/projects" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors">
              Projects
            </Link>
            <Link href="/solutions" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors flex items-center">
              Solutions
              <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
            <Link href="/services" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors flex items-center">
              Services
              <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
            <Link href="/pricing" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white rounded-full transition-colors">
              Concierge
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link href="/auth/register?type=researcher" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Join as Expert
            </Link>
            <Link href="/auth/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Login
            </Link>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full" asChild>
              <Link href="/auth/register?type=client">Request Service</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4">
            <nav className="flex flex-col space-y-3">
              <Link href="/how-it-works" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                How it works
              </Link>
              <Link href="/find-expert" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                Find Expert
              </Link>
              <Link href="/projects" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                Projects
              </Link>
              <Link href="/solutions" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                Solutions
              </Link>
              <Link href="/services" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                Concierge
              </Link>
              <div className="pt-4 border-t space-y-3">
                <Link href="/auth/register?type=researcher" className="block text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                  Join as Expert
                </Link>
                <Link href="/auth/login" className="block text-sm font-medium text-gray-700 hover:text-gray-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-full" asChild>
                  <Link href="/auth/register?type=client" onClick={() => setMobileMenuOpen(false)}>Request Service</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// Dashboard Header for authenticated users
export function DashboardHeader({ userType }: { userType: 'client' | 'researcher' }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href={`/${userType}/dashboard`} className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">ResearchHub</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
