"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Sparkles, Zap, Heart, ArrowRight, Users, Building2, Calendar } from "@/components/icons";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* 3D Mesh Gradient Background */}
        <div className="absolute inset-0 mesh-gradient"></div>
        
        {/* Animated Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large orbs */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-500/30 to-blue-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "4s" }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "6s" }}></div>
          
          {/* Floating 3D shapes */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-blue-600/10 backdrop-blur-sm rounded-2xl rotate-12 animate-float border border-white/10"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-purple-400/10 to-purple-600/10 backdrop-blur-sm rounded-full animate-float border border-white/10" style={{ animationDelay: "1s" }}></div>
          <div className="absolute bottom-40 right-20 w-28 h-28 bg-gradient-to-br from-emerald-400/10 to-emerald-600/10 backdrop-blur-sm rounded-3xl -rotate-12 animate-float border border-white/10" style={{ animationDelay: "3s" }}></div>
          <div className="absolute bottom-32 left-40 w-20 h-20 bg-gradient-to-br from-pink-400/10 to-pink-600/10 backdrop-blur-sm rounded-xl rotate-45 animate-float border border-white/10" style={{ animationDelay: "5s" }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 glass rounded-full border border-blue-300/30 shadow-lg shadow-blue-500/20">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI-Powered Matching
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 animate-slide-up">
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent drop-shadow-2xl">
                Find a way to help DC
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent drop-shadow-lg">
                in under 60 seconds
              </span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-slate-700 mb-12 max-w-3xl mx-auto font-medium animate-slide-up leading-relaxed" style={{ animationDelay: "0.1s" }}>
              AI-powered matching for busy volunteers who want to make a <span className="text-blue-600 font-bold">real impact</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Link href="/match">
                <Button variant="primary" size="lg" className="w-full sm:w-auto group shadow-2xl shadow-blue-500/50">
                  <span className="flex items-center gap-2">
                    Find My Match
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button variant="outline" size="lg" className="w-full sm:w-auto glass border-2 border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600">
                  Browse All Opportunities
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center backdrop-blur-sm bg-white/30">
            <div className="w-1 h-3 bg-slate-600 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-blue-500/50">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <div className="text-6xl font-extrabold gradient-text mb-3">500+</div>
                <div className="text-slate-600 font-semibold text-lg">Volunteers Matched</div>
              </div>
            </div>
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-emerald-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-emerald-500/50">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div className="text-6xl font-extrabold gradient-text mb-3">50+</div>
                <div className="text-slate-600 font-semibold text-lg">DC Organizations</div>
              </div>
            </div>
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-purple-500/50">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                <div className="text-6xl font-extrabold gradient-text mb-3">25</div>
                <div className="text-slate-600 font-semibold text-lg">Active Opportunities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-bold border border-blue-200">
                Simple Process
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-extrabold mb-6 gradient-text">
              How It Works
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Three simple steps to find your perfect volunteer opportunity
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl shadow-blue-500/50">
                  <span className="text-4xl font-bold text-white">1</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Tell Us About Yourself</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Share your skills, causes you care about, and availability preferences in just a few clicks.
                </p>
              </div>
            </div>
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl shadow-purple-500/50">
                  <Zap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Get AI-Powered Matches</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Our advanced AI analyzes your profile and finds your top 3 best-fit opportunities in seconds.
                </p>
              </div>
            </div>
            <div className="glass rounded-3xl p-10 text-center card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-400/10 to-transparent rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl shadow-emerald-500/50">
                  <Heart className="w-12 h-12 text-white" fill={true} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Connect & Volunteer</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Generate personalized outreach messages and start making a real impact in your community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-emerald-500/5"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-xl shadow-blue-500/50">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 gradient-text">
                Ready to Make a Difference?
              </h2>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join hundreds of volunteers making an impact across Washington DC
              </p>
              <Link href="/match">
                <Button variant="primary" size="lg" className="group shadow-2xl shadow-blue-500/50">
                  <span className="flex items-center gap-2">
                    Get Started Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
