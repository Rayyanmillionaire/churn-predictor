"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, BarChart3, BellRing, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <header className="px-6 lg:px-12 h-20 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-slate-900">Retain<span className="text-indigo-600">AI</span></span>
        </Link>
        <nav className="ml-auto flex gap-6 sm:gap-8 items-center">
          <Link className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors" href="#pricing">
            Pricing
          </Link>
          <Link href="/dashboard">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6 shadow-md shadow-indigo-200 transition-all hover:shadow-lg hover:-translate-y-0.5">
              Dashboard
            </Button>
          </Link>
        </nav>
      </header>
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full pt-24 pb-32 md:pt-32 md:pb-40 overflow-hidden relative">
          {/* Background decoration */}
          <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-50 to-transparent -z-10" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-24 -left-24 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
          
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center max-w-4xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide">
                  ✨ Now available for Gyms & Salons
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-7xl text-slate-900 drop-shadow-sm">
                  Stop Churn <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Before It Happens.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-600 md:text-xl/relaxed lg:text-2xl/relaxed mt-6">
                  AI-powered customer retention for local service businesses. Know exactly who is at risk of leaving and take action today.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Link href="/dashboard">
                  <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 h-14 text-lg shadow-xl shadow-indigo-200 transition-all hover:shadow-2xl hover:-translate-y-1 gap-2">
                    Start Retaining <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-slate-200 hover:bg-slate-50 transition-all hover:shadow-md">
                    View Interactive Demo
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="features" className="w-full py-24 bg-white border-t border-slate-100 relative z-10 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything you need to grow</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">We analyze your visit and payment data to give you actionable insights.</p>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              <motion.div whileHover={{ y: -5 }} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm transition-all">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Predictive AI</h3>
                <p className="text-slate-600 leading-relaxed">
                  Upload your customer visits and payments. Our heuristic model scores each customer's risk of churning before they actually leave.
                </p>
              </motion.div>
              
              <motion.div whileHover={{ y: -5 }} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm transition-all">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Actionable Dashboard</h3>
                <p className="text-slate-600 leading-relaxed">
                  See a prioritized list of high-risk customers so you know exactly who to call or text today to save their membership.
                </p>
              </motion.div>
              
              <motion.div whileHover={{ y: -5 }} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm transition-all">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <BellRing className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Log Outcomes</h3>
                <p className="text-slate-600 leading-relaxed">
                  Track your retention efforts and watch your overall churn rate drop as you actively engage your at-risk customers.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-24 bg-slate-50 relative z-10">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple, transparent pricing</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Start for free, upgrade when you need more power.</p>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900">Free</h3>
                <div className="mt-4 flex items-baseline text-5xl font-extrabold text-slate-900">
                  ₹0
                  <span className="ml-1 text-xl font-medium text-slate-500">/mo</span>
                </div>
                <p className="mt-4 text-slate-600">Perfect for small businesses getting started with retention.</p>
                <ul className="mt-8 space-y-4 flex-1">
                  <li className="flex gap-3 items-center text-slate-700">
                    <ArrowRight className="w-4 h-4 text-indigo-600" /> Up to 50 customers
                  </li>
                  <li className="flex gap-3 items-center text-slate-700">
                    <ArrowRight className="w-4 h-4 text-indigo-600" /> Manual CSV upload & scoring
                  </li>
                  <li className="flex gap-3 items-center text-slate-700">
                    <ArrowRight className="w-4 h-4 text-indigo-600" /> Dashboard access
                  </li>
                </ul>
                <Link href="/dashboard" className="mt-8">
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-12">
                    Get Started
                  </Button>
                </Link>
              </div>

              <div className="bg-indigo-600 p-8 rounded-3xl border border-indigo-500 shadow-xl shadow-indigo-200 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  RECOMMENDED
                </div>
                <h3 className="text-2xl font-bold text-white">Pro</h3>
                <div className="mt-4 flex items-baseline text-5xl font-extrabold text-white">
                  ₹999
                  <span className="ml-1 text-xl font-medium text-indigo-200">/mo</span>
                </div>
                <p className="mt-4 text-indigo-100">For growing businesses that want retention on autopilot.</p>
                <ul className="mt-8 space-y-4 flex-1">
                  <li className="flex gap-3 items-center text-indigo-50">
                    <ArrowRight className="w-4 h-4 text-indigo-300" /> Up to 500 customers
                  </li>
                  <li className="flex gap-3 items-center text-indigo-50">
                    <ArrowRight className="w-4 h-4 text-indigo-300" /> Weekly auto-scoring
                  </li>
                  <li className="flex gap-3 items-center text-indigo-50">
                    <ArrowRight className="w-4 h-4 text-indigo-300" /> WhatsApp reminder integration <span className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-1 uppercase tracking-wider">Coming Soon</span>
                  </li>
                </ul>
                <Link href="/dashboard" className="mt-8">
                  <Button className="w-full bg-white hover:bg-indigo-50 text-indigo-600 rounded-full h-12">
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-slate-900 py-12 text-slate-400">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-white">RetainAI</span>
          </div>
          <p className="text-sm">© 2026 RetainAI. All rights reserved.</p>
          <nav className="flex gap-6">
            <Link className="text-sm hover:text-white transition-colors" href="/terms">Terms of Service</Link>
            <Link className="text-sm hover:text-white transition-colors" href="/privacy">Privacy Policy</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
