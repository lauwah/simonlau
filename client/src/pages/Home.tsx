import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Digital Horizon" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <div className="container relative z-10 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              United Christian College
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 glow-text">
              From Regulation <br />
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                to Creation
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Empowering students and teachers through a comprehensive AI journey.
              From foundational literacy to high-end research and design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Link href="/blueprint">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                Explore Blueprint <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/growth-journey">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white/20 hover:bg-white/10 backdrop-blur-sm">
                View ECMD Journey
              </Button>
            </Link>
          </motion.div>


        </div>
      </section>

      {/* Digital Education Policy Quick Link */}
      <section className="py-16 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-blue-900/30 border-y border-white/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Link href="/digital-education-policy">
              <div className="glass-card p-8 md:p-12 rounded-2xl border border-primary/30 hover:border-primary/60 transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] group cursor-pointer">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0 p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
                      香港數字教育政策
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      了解教育局四大重點方向、AI 素養學習架構和負責任使用 AI 的五大原則
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Core Philosophy Section */}
      <section className="py-24 relative bg-black/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Why This Blueprint?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Beyond just using tools, we are redefining the relationship between humans and AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Philosophy 1: From User to Creator */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-10 rounded-3xl border-l-4 border-l-purple-500 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold mb-4 text-white">
                  <span className="text-purple-400">1.</span> Design & Create
                </h3>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  It's not just about using AI. The ultimate goal is to empower teachers and students to <strong className="text-white">Design and Create AI experiences</strong>.
                </p>
                <div className="flex items-center gap-3 text-sm font-mono text-purple-300/80">
                  <span>CONSUMER</span>
                  <div className="h-px w-12 bg-purple-500/50" />
                  <span className="text-purple-300 font-bold">CREATOR</span>
                </div>
              </div>
            </motion.div>

            {/* Philosophy 2: Human-AI Collaboration */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-10 rounded-3xl border-l-4 border-l-cyan-500 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Layers className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold mb-4 text-white">
                  <span className="text-cyan-400">2.</span> Human-AI Collaboration
                </h3>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  Simply put, it's about <strong className="text-white">Human-AI Collaboration</strong> to solve real-life problems.
                </p>
                <div className="flex items-center gap-3 text-sm font-mono text-cyan-300/80">
                  <span>PROBLEM</span>
                  <div className="h-px w-12 bg-cyan-500/50" />
                  <span className="text-cyan-300 font-bold">SOLUTION</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


    </div>
  );
}
