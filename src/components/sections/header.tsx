"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Lock, User, Info, X, Menu, LogOut, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

/**
 * Header component for Kolabtree
 * Includes navigation, logo, and authentication modals (Login/Sign-up)
 */
export default function Header() {
  const { user, loading, signInWithGoogle, signOut } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleLoginModal = () => {
    setIsLoginModalOpen(!isLoginModalOpen);
    setIsForgotPassword(false);
    setActiveTab("login");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[1000] bg-white border-b border-[#e6e6e6] h-[72px] flex items-center">
        <div className="container mx-auto px-4 w-full max-w-[1170px] flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/25a4bf0b-fc1c-45a8-b4e4-d7993215e13b-kolabtree-com/assets/images/Kolabtree_logo_07_09_21-12.svg"
              alt="Kolabtree"
              width={160}
              height={36}
              priority
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/projects"
              className="text-[#1d353f] font-medium text-sm hover:text-[#2d5d67] transition-colors"
            >
              Browse Projects
            </Link>
            <Link
              href="/how-it-works"
              className="text-[#1d353f] font-medium text-sm hover:text-[#2d5d67] transition-colors"
            >
              How It Works
            </Link>
            
            <div className="flex items-center gap-4 ml-4">
              {!user ? (
                <>
                  <button
                    onClick={() => {
                      setActiveTab("login");
                      setIsLoginModalOpen(true);
                    }}
                    className="text-[#1d353f] font-medium text-sm px-4 py-2 hover:bg-[#f4f7f6] rounded-sm transition-colors"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("signup");
                      setIsLoginModalOpen(true);
                    }}
                    className="bg-[#2D5D67] text-white font-medium text-sm px-6 py-2 rounded-[4px] hover:opacity-90 transition-opacity shadow-sm"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <div className="relative">
                  <button 
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 text-[#1d353f] font-medium text-sm hover:text-[#2d5d67] transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#2D5D67] flex items-center justify-center text-white text-xs uppercase">
                      {user.email?.[0]}
                    </div>
                    <span>{user.email?.split('@')[0]}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-[#e6e6e6] animate-in slide-in-from-top-2 duration-200">
                      <Link href="/dashboard" className="block px-4 py-2 text-sm text-[#1d353f] hover:bg-[#f4f7f6]">Dashboard</Link>
                      <Link href="/profile" className="block px-4 py-2 text-sm text-[#1d353f] hover:bg-[#f4f7f6]">Profile</Link>
                      <button 
                        onClick={() => signOut()}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2">
            <Menu className="w-6 h-6 text-[#1d353f]" />
          </button>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-[72px]" />

      {/* Auth Modal Backdrop */}
      {isLoginModalOpen && (
        <div 
          className="fixed inset-0 z-[1100] bg-black/60 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) toggleLoginModal();
          }}
        >
          {/* Modal Content */}
          <div className="bg-white w-full max-w-[480px] rounded-lg shadow-2xl relative overflow-hidden my-auto">
            {/* Header / Tabs */}
            <div className="border-b border-[#e6e6e6]">
              <button 
                onClick={toggleLoginModal}
                className="absolute right-4 top-4 text-[#555] hover:text-[#000] z-20"
              >
                <X className="w-6 h-6" />
              </button>

              {!isForgotPassword && (
                <div className="flex">
                  <button
                    className={`flex-1 py-4 text-center font-semibold text-base transition-colors relative ${
                      activeTab === "login" 
                        ? "text-[#2d5d67]" 
                        : "text-[#555] bg-[#fdfdfd]"
                    }`}
                    onClick={() => setActiveTab("login")}
                  >
                    Log in
                    {activeTab === "login" && (
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2d5d67]" />
                    )}
                  </button>
                  <button
                    className={`flex-1 py-4 text-center font-semibold text-base transition-colors relative ${
                      activeTab === "signup" 
                        ? "text-[#2d5d67]" 
                        : "text-[#555] bg-[#fdfdfd]"
                    }`}
                    onClick={() => setActiveTab("signup")}
                  >
                    Create account
                    {activeTab === "signup" && (
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2d5d67]" />
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="p-8">
              {/* Social Login Section */}
                <div className="mb-6">
                  <button 
                    onClick={() => signInWithGoogle()}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 border border-[#e6e6e6] text-[#1d353f] py-2.5 px-4 rounded hover:bg-[#f4f7f6] transition-colors disabled:opacity-50"
                  >
                    <img 
                      src="https://www.google.com/favicon.ico"
                      alt="Google"
                      className="w-5 h-5"
                    />
                    <span>{loading ? "Connecting..." : "Continue with Google"}</span>
                  </button>
                
                <div className="flex items-center mt-3 gap-2">
                  <input type="checkbox" id="privacy-social" className="w-4 h-4 accent-[#2d5d67]" defaultChecked />
                  <label htmlFor="privacy-social" className="text-xs text-[#555]">
                    Yes, I understand and agree to the <Link href="/privacy-policy" className="text-[#2d5d67] hover:underline">Privacy Policy</Link>.
                  </label>
                </div>
              </div>

              <div className="relative flex items-center justify-center mb-6">
                <hr className="w-full border-[#e6e6e6]" />
                <span className="absolute bg-white px-3 text-xs text-[#999] font-medium tracking-wider">OR</span>
              </div>

              {/* Login Form */}
              {activeTab === "login" && !isForgotPassword && (
                <form className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input 
                      type="password" 
                      placeholder="Password" 
                      className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <button 
                      type="button"
                      onClick={() => setIsForgotPassword(true)}
                      className="text-xs text-[#2d5d67] font-medium hover:underline"
                    >
                      Forgot your password?
                    </button>
                    <button className="bg-[#4cae4c] text-white px-8 py-2.5 rounded font-semibold text-sm hover:bg-[#449d44] transition-all shadow-sm">
                      Log in
                    </button>
                  </div>
                </form>
              )}

              {/* Forgot Password Section */}
              {isForgotPassword && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#1d353f]">Forgot your password</h3>
                  <p className="text-sm text-[#555] leading-relaxed">
                    Lost your password? Please enter your email address. You will receive a link to create a new password.
                  </p>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button 
                      onClick={() => setIsForgotPassword(false)}
                      className="text-xs text-[#2d5d67] font-medium hover:underline"
                    >
                      Back to log in
                    </button>
                    <button className="bg-[#4cae4c] text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-[#449d44] transition-all shadow-sm">
                      Reset Password
                    </button>
                  </div>
                </div>
              )}

              {/* Sign Up Form */}
              {activeTab === "signup" && (
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                      <input 
                        type="text" 
                        placeholder="First Name" 
                        className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                      />
                    </div>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                      <input 
                        type="text" 
                        placeholder="Last Name" 
                        className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input 
                      type="password" 
                      placeholder="Password" 
                      className="w-full pl-10 pr-4 py-2.5 border border-[#e6e6e6] rounded outline-none focus:border-[#2d5d67] transition-colors text-sm"
                    />
                  </div>

                  <div className="relative bg-[#f9f9f9] rounded flex items-center pr-3 border border-[#e6e6e6]">
                    <select className="w-full pl-3 pr-8 py-2.5 bg-transparent outline-none text-sm text-[#555] appearance-none cursor-pointer">
                      <option>How did you hear about us?</option>
                      <option>Google search</option>
                      <option>LinkedIn</option>
                      <option>Word of mouth</option>
                      <option>Online ad</option>
                    </select>
                    <Info className="w-4 h-4 text-[#999]" />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <input type="checkbox" id="terms" className="w-5 h-5 shrink-0 accent-[#2d5d67] mt-1" />
                    <label htmlFor="terms" className="text-xs text-[#555] leading-relaxed">
                      Yes, I understand and agree to Kolabtree&apos;s <Link href="/fl-user-agreement" className="text-[#2d5d67] hover:underline">Terms and Conditions</Link> and <Link href="/fl-privacy-policy" className="text-[#2d5d67] hover:underline">Privacy Policy</Link>.
                    </label>
                  </div>

                  <button className="w-full bg-[#4cae4c] text-white py-3 rounded font-bold text-sm hover:bg-[#449d44] transition-all shadow-md mt-4">
                    CREATE ACCOUNT
                  </button>
                </form>
              )}

              {/* Login State Footer */}
              {!isForgotPassword && activeTab === "login" && (
                <div className="mt-6 pt-6 border-t border-[#f0f0f0] text-center">
                  <p className="text-sm text-[#555]">
                    Do not have an account ?{" "}
                    <button 
                      onClick={() => setActiveTab("signup")}
                      className="text-[#2d5d67] font-semibold hover:underline"
                    >
                      Create new account
                    </button>
                  </p>
                </div>
              )}
              
              {activeTab === "signup" && (
                <div className="mt-6 text-center">
                  <p className="text-sm text-[#555]">
                    Already have an account ?{" "}
                    <button 
                      onClick={() => setActiveTab("login")}
                      className="text-[#2d5d67] font-semibold hover:underline"
                    >
                      Log in
                    </button>
                  </p>
                </div>
              )}
            </div>

            {/* Warning Message Context (Invisible as per HTML structure requirement) */}
            <div className="hidden">
              <h4 id="accept-error-msg">There was an error while logging in. Please try again.</h4>
              <p>We recommend the latest version of Chrome and Firefox for best view</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}