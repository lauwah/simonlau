import { motion } from "framer-motion";
import { Link } from "wouter";
import { MessageCircle, PenTool, Settings, Palette, ArrowRight, Cpu, Database, Smartphone, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// AI-ECMD Journey Steps
const ecmdJourney = [
  {
    id: "engage",
    letter: "E",
    title: "ENGAGE 問",
    description: "Learn to ask the right questions and interact with AI tools",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/30",
    icon: MessageCircle
  },
  {
    id: "create",
    letter: "C",
    title: "CREATE 用",
    description: "Use AI as a tool to build, write, and generate content",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/30",
    icon: PenTool
  },
  {
    id: "manage",
    letter: "M",
    title: "MANAGE 管",
    description: "Direct and monitor AI applications responsibly",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
    icon: Settings
  },
  {
    id: "design",
    letter: "D",
    title: "DESIGN 造",
    description: "Design new solutions with AI as a co-pilot",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    icon: Palette
  }
];

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-display font-bold glow-text">
              About the Blueprint
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              The UCC AI Ecosystem Blueprint represents our strategic vision for integrating Artificial Intelligence into the fabric of our educational environment.
            </p>
          </div>

          {/* Vision Section */}
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-primary">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              We envision a future where AI is not just a tool, but a partner in learning and creation. Our goal is to transition <strong className="text-white">from Regulation to Creation</strong>. By empowering both students and teachers, we aim to build a community of creators who can leverage AI to solve real-world problems.
            </p>
          </div>

          {/* Two Pillars */}
          <div>
            <h2 className="text-2xl font-display font-bold mb-8 text-center">Strategic Pillars</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-2xl border-l-4 border-l-cyan-500"
              >
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">Student Pillar</h3>
                <p className="text-sm text-cyan-200/70 mb-4">From User to Creator</p>
                <p className="text-muted-foreground">
                  Guiding students from being passive users to active creators. The journey starts with foundational literacy and progresses to advanced application design, ensuring every student finds their path in the AI era.
                </p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-2xl border-l-4 border-l-purple-500"
              >
                <h3 className="text-2xl font-bold mb-3 text-purple-400">Teacher Pillar</h3>
                <p className="text-sm text-purple-200/70 mb-4">From Efficiency to Design</p>
                <p className="text-muted-foreground">
                  Empowering educators to move from efficiency-focused tasks to high-level experience design. We provide the tools and autonomy for teachers to innovate in their curriculum and research.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-accent">Infrastructure</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Built on a foundation of security and privacy. Our on-premise LLM stack and secure sandboxes ensure that innovation happens in a safe environment. We prioritize data protection while providing access to cutting-edge enterprise tools.
            </p>
          </div>

          {/* AI-ECMD Journey Section */}
          <div className="space-y-8">
            <div className="text-center">
              <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
                Growth Framework
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                AI-ECMD Journey
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A structured pathway for developing AI literacy and capability, from initial engagement to advanced design.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {ecmdJourney.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card p-6 rounded-2xl ${step.border} border text-center relative overflow-hidden group`}
                >
                  <div className={`absolute inset-0 ${step.bg} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="relative z-10">
                    <span className={`text-5xl font-display font-bold ${step.color} block mb-2`}>{step.letter}</span>
                    <h3 className="font-bold mb-2">{step.title}</h3>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                  {index < ecmdJourney.length - 1 && (
                    <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-white/30 z-20" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Learn More Button */}
            <div className="text-center pt-4">
              <Link href="/growth-journey">
                <Button size="lg" className="gap-2">
                  Explore the Full Journey
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Three Core Concepts */}
          <div className="space-y-8">
            <div className="text-center">
              <span className="inline-block px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-sm font-medium mb-4">
                Key Innovations
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Core Concepts
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Three foundational concepts that drive our AI ecosystem forward.
              </p>
            </div>

            {/* Concept 1: eClass PIA */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel p-8 md:p-10 rounded-3xl border border-green-500/30 bg-green-950/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-green-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                        <Database className="w-6 h-6 text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-green-400">eClass PIA for eAdmin & eLearning</h3>
                    </div>
                    <p className="text-sm text-green-200/70 mb-4">Comprehensive AI Platform • Unlimited Possibilities</p>
                    <p className="text-muted-foreground leading-relaxed">
                      AI integrated into a comprehensive platform that houses all student data. With eClass PIA, AI can develop <strong className="text-white">unlimited possibilities</strong> - from personalized learning paths to intelligent administrative workflows. The combination of eAdmin and eLearning creates a unified ecosystem where AI enhances every aspect of school life.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["Student Data", "Personalized Learning", "Smart Admin", "Gen Tools"].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-green-500/20">
                    <img 
                      src="/images/eclass-pia-concept.png" 
                      alt="eClass PIA - AI Education Core" 
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Concept 2: Bring Your Own AI Device */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel p-8 md:p-10 rounded-3xl border border-cyan-500/30 bg-cyan-950/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1 rounded-xl overflow-hidden border border-cyan-500/20">
                    <img 
                      src="/images/byoaid-concept.png" 
                      alt="Bring Your Own AI Device - Mac Studio and MacBook" 
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                        <Cpu className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-cyan-400">Bring Your Own AI Device</h3>
                    </div>
                    <p className="text-sm text-cyan-200/70 mb-4">Pave@MacStudio • Estha@Mac • Future of Personal AI</p>
                    <p className="text-muted-foreground leading-relaxed">
                      We are pioneering the concept of <strong className="text-white">Bring Your Own AI Device</strong>. With Pave running on Mac Studio and Estha.ai on Mac, we demonstrate that powerful AI experiences can be delivered through personal, on-premise devices. This approach ensures privacy, reduces latency, and empowers users to have their own AI companion.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["On-premise AI", "Privacy First", "Personal AI", "Mac Studio"].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Concept 3: AI-ECMD Framework */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel p-8 md:p-10 rounded-3xl border border-purple-500/30 bg-purple-950/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-purple-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-purple-400">AI-ECMD Journey Framework</h3>
                    </div>
                    <p className="text-sm text-purple-200/70 mb-4">Engage • Create • Manage • Design</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Our AI-ECMD framework provides a clear progression path for AI literacy. Starting with <strong className="text-white">Engage</strong> (learning to interact), moving to <strong className="text-white">Create</strong> (using AI to build), then <strong className="text-white">Manage</strong> (directing AI responsibly), and finally <strong className="text-white">Design</strong> (creating new AI experiences). This journey ensures everyone can find their place in the AI era.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["問 Engage", "用 Create", "管 Manage", "造 Design"].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6">
                      <Link href="/growth-journey">
                        <Button variant="outline" className="gap-2 border-purple-500/30 hover:bg-purple-500/10">
                          View Full Journey
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-purple-500/20">
                    <img 
                      src="/images/ecmd-calligraphy.jpg" 
                      alt="AI-ECMD Journey Framework" 
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* AILit Framework Summary */}
          <div className="space-y-8">
            <div className="text-center">
              <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
                International Standard
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                AILit Framework
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                基於國際 AI 素養標準，將 ECMD 四階段細分為 22 項具體能力指標
              </p>
            </div>

            <Card className="p-8 md:p-12 bg-muted/30 border-primary/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-yellow-400/20 border-2 border-yellow-400/30 flex items-center justify-center">
                    <div>
                      <div className="text-4xl font-display font-bold text-yellow-400">7</div>
                      <div className="text-xs text-yellow-400/70">項能力</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <MessageCircle className="w-4 h-4 text-yellow-400" />
                      <h3 className="font-bold text-yellow-400">Engage</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">探索 AI 的角色、影響與倒理考量</p>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-pink-400/20 border-2 border-pink-400/30 flex items-center justify-center">
                    <div>
                      <div className="text-4xl font-display font-bold text-pink-400">5</div>
                      <div className="text-xs text-pink-400/70">項能力</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <PenTool className="w-4 h-4 text-pink-400" />
                      <h3 className="font-bold text-pink-400">Create</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">使用 AI 探索、原型與協作創造</p>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-cyan-400/20 border-2 border-cyan-400/30 flex items-center justify-center">
                    <div>
                      <div className="text-4xl font-display font-bold text-cyan-400">5</div>
                      <div className="text-xs text-cyan-400/70">項能力</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Settings className="w-4 h-4 text-cyan-400" />
                      <h3 className="font-bold text-cyan-400">Manage</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">決策、分解、指導與委派 AI 任務</p>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-purple-400/20 border-2 border-purple-400/30 flex items-center justify-center">
                    <div>
                      <div className="text-4xl font-display font-bold text-purple-400">5</div>
                      <div className="text-xs text-purple-400/70">項能力</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Palette className="w-4 h-4 text-purple-400" />
                      <h3 className="font-bold text-purple-400">Design</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">設計、比較、評估 AI 系統</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link href="/growth-journey">
                  <Button size="lg" variant="outline" className="gap-2 border-primary/30 hover:bg-primary/10">
                    <GraduationCap className="w-5 h-5" />
                    查看完整能力框架
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Resources Section */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <h2 className="text-2xl font-display font-bold mb-6 text-center">
              <span className="text-primary">Resources</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://rootedgame-8eyfhlak.manus.space/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 hover:border-cyan-500/50 transition-all hover:scale-105"
              >
                <span className="text-cyan-400 font-medium">AI Vocab Platform</span>
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-8">
            <p className="text-sm text-muted-foreground">
              Designed for UCC • 2025
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
