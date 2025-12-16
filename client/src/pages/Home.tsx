import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Layers, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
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
              UCC AI Ecosystem Blueprint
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
                View Growth Journey
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-4"
          >
            <a href="https://ai-lauwah.base44.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors border-b border-primary/30 hover:border-primary pb-1">
              <Sparkles className="h-4 w-4" />
              <span>Try our AI Apps Collection</span>
            </a>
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

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 rounded-2xl space-y-4 hover:border-primary/50 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Dual Pillars</h3>
              <p className="text-muted-foreground">
                A structured approach focusing on both Student Learning Journey and Teacher Empowerment.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-2xl space-y-4 hover:border-secondary/50 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Growth Journey</h3>
              <p className="text-muted-foreground">
                From Engage to Design. A clear path for evolving AI literacy and capability.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8 rounded-2xl space-y-4 hover:border-accent/50 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Innovation</h3>
              <p className="text-muted-foreground">
                Leveraging cutting-edge tools like Gemini Enterprise and custom AI workspaces.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
