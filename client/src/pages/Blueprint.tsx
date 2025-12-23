import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import InteractiveBlueprint from "@/components/InteractiveBlueprint";

// Data for the blueprint
const studentPillar = [
  {
    level: "Foundation (All Students)",
    title: "School AI English Platform",
    subtitle: "Powered by AI English Platform",
    color: "from-cyan-500 to-blue-500",
    description: "Building vocabulary foundation for AI interaction.",
    ecmdStages: ["C"]
  },
  {
    level: "Junior Forms",
    title: "Student-Led Learning Experience",
    subtitle: "Powered by PaveCore (On-premise Mac Studio)",
    color: "from-blue-500 to-indigo-500",
    description: "Engaging students with safe, on-premise AI tools.",
    ecmdStages: ["E"]
  },
  {
    level: "Literacy (Selected)",
    title: "Media Literacy throughout Storytelling",
    subtitle: "Powered by LexStory",
    color: "from-indigo-500 to-orange-400",
    description: "Developing media literacy through visual storytelling.",
    ecmdStages: ["E", "C"]
  },
  {
    level: "Senior/Advanced",
    title: "Build without Limits",
    subtitle: "Powered by Pave Vibestudio",
    color: "from-orange-400 to-orange-600",
    description: "App design through Vibe coding.",
    ecmdStages: ["D"]
  }
];

const teacherPillar = [
  {
    level: "Efficiency",
    title: "Engage and Create in AI Workspace",
    subtitle: "via Kuse.ai Platform",
    color: "from-purple-400 to-purple-600",
    description: "Streamlining workflows with AI workspaces.",
    ecmdStages: ["C", "M"]
  },
  {
    level: "Experience Design",
    title: "Create and Design Persona Experience",
    subtitle: "Powered by Estha.ai",
    color: "from-purple-600 to-fuchsia-600",
    description: "Designing personalized learning experiences.",
    ecmdStages: ["C", "D"]
  },
  {
    level: "Assessment",
    title: "Create and Manage for Assessment Chain",
    subtitle: "via Exampedite Ai Platform",
    color: "from-fuchsia-600 to-pink-600",
    description: "Revolutionizing assessment with AI chains.",
    ecmdStages: ["E", "C"]
  },
  {
    level: "High-End Research",
    title: "Deep Research and Design with AI",
    subtitle: "Powered by Google Gemini Enterprise",
    color: "from-pink-600 to-rose-600",
    description: "Conducting deep research with enterprise-grade AI.",
    ecmdStages: ["D"]
  },
  {
    level: "Autonomy",
    title: "Subject-based Adoption",
    subtitle: "Departmental Policy",
    color: "from-rose-600 to-green-500",
    description: "Autonomous adoption policies for departments.",
    ecmdStages: ["M"]
  }
];

export default function Blueprint() {
  const [activeTab, setActiveTab] = useState<"student" | "teacher">("student");

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold glow-text">
            UCC AI Ecosystem Blueprint
          </h1>
          <p className="text-xl text-muted-foreground">
            Strategy: From Regulation to Creation (Ai-ECMD Journey)
          </p>
        </div>

        {/* Interactive Blueprint */}
        <div className="mb-16">
          <InteractiveBlueprint />
          <p className="text-center text-sm text-muted-foreground mt-4 flex items-center justify-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Hover and click on the blueprint blocks to explore details
          </p>
        </div>

        {/* Interactive Blueprint Visualization */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Student Pillar Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-orange-500 p-0.5">
                <div className="h-full w-full bg-black/50 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <img src="/images/student-pillar.png" alt="Student" className="h-10 w-10" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold text-gradient-student">Student Pillar</h2>
                <p className="text-muted-foreground">From User to Creator</p>
              </div>
            </div>

            <div className="relative space-y-4 pl-8 border-l-2 border-white/10">
              {studentPillar.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-xl border-l-4 hover:scale-105 transition-transform cursor-pointer group"
                  style={{ borderLeftColor: "transparent" }}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b ${item.color}`} />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">
                    {item.level}
                  </span>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                    <div className="flex gap-1">
                      {item.ecmdStages.map((stage) => (
                        <span 
                          key={stage}
                          className={cn(
                            "px-2 py-0.5 rounded text-xs font-bold",
                            stage === "E" && "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
                            stage === "C" && "bg-pink-500/20 text-pink-400 border border-pink-500/30",
                            stage === "M" && "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
                            stage === "D" && "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                          )}
                        >
                          {stage}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-white/80 mb-2">{item.subtitle}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Teacher Pillar Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 p-0.5">
                <div className="h-full w-full bg-black/50 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <img src="/images/teacher-pillar.png" alt="Teacher" className="h-10 w-10" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold text-gradient-teacher">Teacher Pillar</h2>
                <p className="text-muted-foreground">From Efficiency to Design</p>
              </div>
            </div>

            <div className="relative space-y-4 pl-8 border-l-2 border-white/10">
              {teacherPillar.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-xl border-l-4 hover:scale-105 transition-transform cursor-pointer group"
                  style={{ borderLeftColor: "transparent" }}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b ${item.color}`} />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">
                    {item.level}
                  </span>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold group-hover:text-secondary transition-colors">{item.title}</h3>
                    <div className="flex gap-1">
                      {item.ecmdStages.map((stage) => (
                        <span 
                          key={stage}
                          className={cn(
                            "px-2 py-0.5 rounded text-xs font-bold",
                            stage === "E" && "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
                            stage === "C" && "bg-pink-500/20 text-pink-400 border border-pink-500/30",
                            stage === "M" && "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
                            stage === "D" && "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                          )}
                        >
                          {stage}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-white/80 mb-2">{item.subtitle}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* eClass PIA Showcase Section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-sm font-medium mb-4">
              Comprehensive AI for Teachers
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              <span className="text-green-400">Gen</span>@eClass PIA
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering teachers to <strong className="text-white">CREATE</strong> diverse teaching resources with AI.
              Beyond admin efficiency, PIA enables teachers to generate educational materials instantly.
            </p>
          </div>

          {/* Two Pillars of eClass PIA */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-2xl border border-green-500/30 bg-green-950/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🎯</span>
                  <h3 className="text-xl font-bold text-green-400">Teaching Creativity</h3>
                </div>
                <p className="text-sm text-green-200/70 mb-4">Gen Audio • Gen Image • Gen Worksheet • Gen Interactive</p>
                <p className="text-muted-foreground">
                  Teachers can instantly generate diverse teaching materials: audio recordings, images, worksheets, 
                  interactive content, infographics, and video subtitles - all powered by AI.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Create", "Generate", "Design"].map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-2xl border border-blue-500/30 bg-blue-950/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">📋</span>
                  <h3 className="text-xl font-bold text-blue-400">Admin Efficiency</h3>
                </div>
                <p className="text-sm text-blue-200/70 mb-4">Smart Admin • Workflow Optimization • Data Management</p>
                <p className="text-muted-foreground">
                  Streamline school operations with intelligent administrative tools. From scheduling to 
                  data management, eClass PIA optimizes every aspect of school administration.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Manage", "Optimize", "Automate"].map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Infrastructure Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-center mb-8">Infrastructure Foundation</h2>
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-panel p-8 rounded-2xl border border-cyan-500/30 bg-cyan-950/10 max-w-2xl mx-auto"
          >
            <h3 className="text-xl font-bold text-cyan-400 mb-2">On-premise LLM Stack</h3>
            <p className="text-sm text-cyan-200/70 mb-4">Mac Studio • Safe Sandbox • Privacy First</p>
            <p className="text-muted-foreground">
              Secure, local AI infrastructure ensuring data privacy and safety for all students and staff.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
