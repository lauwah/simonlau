import { motion } from "framer-motion";
import { MessageCircle, Settings, PenTool, Palette, Calendar } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Gantt Chart Data
const timelineData = [
  // 2025 Q1
  { name: "eClass PIA", start: "2025-01-01", end: "2026-01-31", category: "Infrastructure", status: "Live", stage: "Create" },
  // 2025 Q2
  { name: "Estha.ai", start: "2025-04-01", end: "2026-01-31", category: "Teacher", status: "Live", stage: "Design" },
  // 2025 Q3
  { name: "AI English Platform", start: "2025-07-01", end: "2026-01-31", category: "Student", status: "Live", stage: "Engage" },
  { name: "Kuse.ai", start: "2025-09-01", end: "2026-01-31", category: "Teacher", status: "Live", stage: "Create" },
  // 2025 Q4
  { name: "Exampedite", start: "2025-10-01", end: "2026-01-31", category: "Teacher", status: "Upcoming", stage: "Create" },
  { name: "LexStory", start: "2025-11-01", end: "2026-01-31", category: "Student", status: "Upcoming", stage: "Create" },
  // 2026 Q1
  { name: "Pave Core", start: "2026-01-01", end: "2026-01-31", category: "Student", status: "Upcoming", stage: "Engage" },
  { name: "Pave Vibestudio", start: "2026-01-01", end: "2026-01-31", category: "Student", status: "Upcoming", stage: "Design" },
  { name: "Gemini Enterprise", start: "2026-01-01", end: "2026-01-31", category: "Teacher", status: "Upcoming", stage: "Design" },
  { name: "On-premise LLM", start: "2026-01-01", end: "2026-01-31", category: "Infrastructure", status: "Upcoming", stage: "Manage" },
].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

const journeySteps = [
  {
    id: "engage",
    title: "ENGAGE 問",
    icon: MessageCircle,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
    description: "The starting point of curiosity. Students and teachers learn to ask the right questions and interact with AI tools.",
    tools: ["AI English Platform", "Pave Core", "Exampedite"],
    stories: [
      {
        title: "First Encounter",
        content: "Students using AI English Platform to build vocabulary through interactive conversations.",
        author: "Junior Form Student"
      },
      {
        title: "Curiosity Sparked",
        content: "Teachers exploring how AI can assist in lesson planning and administrative tasks.",
        author: "New Teacher"
      }
    ]
  },
  {
    id: "create",
    title: "CREATE 用",
    icon: PenTool,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    description: "Moving from passive consumption to active creation. Using AI as a tool to build, write, and generate content.",
    tools: ["LexStory", "Kuse.ai", "Exampedite", "eClass PIA"],
    stories: [
      {
        title: "Visual Storytelling",
        content: "Students using LexStory to create compelling visual narratives and media projects.",
        author: "Media Class"
      },
      {
        title: "Resource Generation",
        content: "Teachers using eClass PIA to Gen Audio, Gen Worksheet, Gen Interactive Materials and more.",
        author: "Subject Panel Head"
      }
    ]
  },
  {
    id: "manage",
    title: "MANAGE 管",
    icon: Settings,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    description: "Role of a Coach: Directing and Monitoring AI applications. Users learn to guide AI output and oversee its usage responsibly.",
    tools: ["Kuse.ai", "Pave Core"],
    stories: [
      {
        title: "Workflow Optimization",
        content: "Teachers using Kuse.ai to manage and organize AI-generated content effectively.",
        author: "Admin Team"
      },
      {
        title: "Safe Exploration",
        content: "Using Pave Core on-premise solutions to ensure data privacy while learning.",
        author: "IT Coordinator"
      }
    ]
  },
  {
    id: "design",
    title: "DESIGN 造",
    icon: Palette,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
    description: "The pinnacle of the journey. Designing new solutions, systems, and experiences with AI as a co-pilot.",
    tools: ["Pave Vibestudio", "Estha.ai", "Google Gemini Enterprise"],
    stories: [
      {
        title: "App Development",
        content: "Advanced students building real-world applications using Pave Vibestudio.",
        author: "Computer Science Club"
      },
      {
        title: "Experience Design",
        content: "Teachers designing personalized learning pathways and persona experiences with Estha.ai.",
        author: "Curriculum Developer"
      }
    ]
  }
];

export default function GrowthJourney() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold glow-text">
            The Ai-ECMD Growth Journey
          </h1>
          <p className="text-xl text-muted-foreground">
            A step-by-step evolution from basic engagement to creative design.
          </p>
        </div>

        {/* Original Growth Journey Image */}
        <div className="mb-24 rounded-2xl overflow-hidden border border-white/10 shadow-2xl max-w-5xl mx-auto">
          <img 
            src="/images/growth-journey-original.png" 
            alt="Ai-ECMD Growth Journey Original" 
            className="w-full h-auto"
          />
        </div>

        {/* Gantt Chart Progress Visualization */}
        <div className="mb-32 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-display font-bold text-white">Implementation Timeline</h2>
          </div>
          
          <div className="glass-card p-6 rounded-xl border border-white/10 overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Timeline Header */}
              <div className="flex border-b border-white/10 pb-4 mb-4 text-sm text-muted-foreground font-mono">
                <div className="w-48 shrink-0">Tool / Platform</div>
                <div className="flex-1 grid grid-cols-12 gap-1 text-center text-xs">
                  <div className="col-span-2">Q1 2025</div>
                  <div className="col-span-2">Q2 2025</div>
                  <div className="col-span-2">Q3 2025</div>
                  <div className="col-span-2">Q4 2025</div>
                  <div className="col-span-4 border-l border-white/10 bg-white/5">Q1 2026 (Launch)</div>
                </div>
              </div>

              {/* Timeline Rows */}
              <div className="space-y-3">
                {timelineData.map((item, index) => {
                  // Calculate position and width based on dates
                  // Total span: Jan 2025 to Jan 2026 (13 months)
                  const startDate = new Date(item.start);
                  const startMonth = startDate.getMonth() + (startDate.getFullYear() - 2025) * 12;
                  const duration = 13 - startMonth; // Until Jan 2026
                  
                  // Grid has 12 columns representing quarters, but we need finer grain
                  // Let's map 13 months to 100% width
                  const leftPos = (startMonth / 13) * 100;
                  const width = (duration / 13) * 100;

                  return (
                    <div key={index} className="flex items-center group">
                      <div className="w-48 shrink-0 text-sm font-medium text-slate-300 flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          item.category === 'Student' ? 'bg-orange-400' : 
                          item.category === 'Teacher' ? 'bg-purple-400' : 'bg-blue-400'
                        }`} />
                        <div className="flex flex-col">
                          <span>{item.name}</span>
                          <span className={`text-[10px] uppercase tracking-wider font-bold ${
                            item.stage === 'Engage' ? 'text-yellow-400' :
                            item.stage === 'Create' ? 'text-pink-400' :
                            item.stage === 'Manage' ? 'text-cyan-400' :
                            'text-purple-400'
                          }`}>
                            {item.stage}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 relative h-8 bg-white/5 rounded-full overflow-hidden">
                        {/* Progress Bar */}
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <motion.div 
                                className={`absolute h-full rounded-full flex items-center px-3 text-[10px] font-bold text-black/70 whitespace-nowrap cursor-help
                                  ${item.category === 'Student' ? 'bg-gradient-to-r from-orange-500/80 to-orange-300' : 
                                    item.category === 'Teacher' ? 'bg-gradient-to-r from-purple-500/80 to-purple-300' : 
                                    'bg-gradient-to-r from-blue-500/80 to-blue-300'}
                                `}
                                style={{ left: `${leftPos}%`, width: `${width}%` }}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${width}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                              >
                                {item.status === 'Live' && <span className="ml-auto">LIVE</span>}
                              </motion.div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="font-bold">{item.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                  item.category === 'Student' ? 'border-orange-500/30 text-orange-300 bg-orange-500/10' : 
                                  item.category === 'Teacher' ? 'border-purple-500/30 text-purple-300 bg-purple-500/10' : 
                                  'border-blue-500/30 text-blue-300 bg-blue-500/10'
                                }`}>
                                  {item.category}
                                </span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                  item.stage === 'Engage' ? 'border-yellow-500/30 text-yellow-300 bg-yellow-500/10' :
                                  item.stage === 'Create' ? 'border-pink-500/30 text-pink-300 bg-pink-500/10' :
                                  item.stage === 'Manage' ? 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10' :
                                  'border-purple-500/30 text-purple-300 bg-purple-500/10'
                                }`}>
                                  {item.stage}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">Launch: {item.start}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        {/* Current Date Marker Line */}
                        <div className="absolute top-0 bottom-0 w-px bg-red-500/50 z-10" style={{ left: '85%' }}>
                          <div className="absolute -top-1 -translate-x-1/2 text-[8px] text-red-400 font-mono">NOW</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex gap-6 mt-6 text-xs text-muted-foreground justify-end border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-400" /> Student Tools
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-400" /> Teacher Tools
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400" /> Infrastructure
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Connecting Line - Static Background */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/5 hidden md:block" />
          
          {/* Connecting Line - Animated Progress */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-yellow-400 via-pink-400 to-purple-500 hidden md:block origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          <div className="space-y-24">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content Side */}
                  <div className={`flex-1 ${isEven ? "md:text-right" : "md:text-left"}`}>
                    <div className={`inline-flex items-center gap-3 mb-4 ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}>
                      <div className={`p-3 rounded-xl ${step.bg} ${step.color}`}>
                        <step.icon className="h-8 w-8" />
                      </div>
                      <h2 className={`text-4xl font-display font-bold ${step.color}`}>
                        {step.title}
                      </h2>
                    </div>
                    <p className="text-lg text-muted-foreground mb-4">
                      {step.description}
                    </p>

                    {/* Related Tools Tags */}
                    <div className={`flex flex-wrap gap-2 mb-6 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                      {step.tools?.map((tool) => (
                        <a 
                          key={tool} 
                          href={`/blueprint#${tool.replace(/\s+/g, '-').toLowerCase()}`}
                          className={`px-2 py-1 rounded text-xs font-medium border ${step.border} ${step.color} bg-black/20 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1`}
                        >
                          {tool}
                          <span className="opacity-50 text-[10px]">↗</span>
                        </a>
                      ))}
                    </div>
                    
                    {/* Stories */}
                    <div className={`grid gap-4 ${isEven ? "justify-items-end" : "justify-items-start"}`}>
                      {step.stories.map((story, i) => (
                        <div 
                          key={i}
                          className={`glass-card p-4 rounded-lg border-l-4 max-w-md text-left
                            ${step.border.replace('border', 'border-l')}
                          `}
                        >
                          <h4 className="font-bold text-white mb-1">{story.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{story.content}</p>
                          <span className="text-xs font-mono text-white/50">- {story.author}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Center Marker (Desktop only) */}
                  <div className="relative hidden md:flex items-center justify-center w-16">
                    <div className={`h-8 w-8 rounded-full border-4 bg-background z-10 ${step.border.replace('border', 'border-')}`} />
                  </div>

                  {/* Empty Side for Balance */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
