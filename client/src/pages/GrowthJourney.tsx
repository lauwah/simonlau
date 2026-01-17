import { motion } from "framer-motion";
import { MessageCircle, Settings, PenTool, Palette, Calendar, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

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
  const { isAuthenticated, loading } = useAuth();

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

        {/* AILit Framework 22 Competences */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                AILit Framework
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              基於國際 AI 素養標準，將 ECMD 四階段細分為 <span className="text-primary font-semibold">22 項具體能力指標</span>
            </p>
            <div className="flex items-center justify-center gap-4 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="text-muted-foreground">Engage: 7 項</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink-400" />
                <span className="text-muted-foreground">Create: 5 項</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-400" />
                <span className="text-muted-foreground">Manage: 5 項</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-400" />
                <span className="text-muted-foreground">Design: 5 項</span>
              </div>
            </div>
          </div>

          <Tabs defaultValue="engage" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-muted/50">
              <TabsTrigger value="engage" className="data-[state=active]:bg-yellow-400/20 data-[state=active]:text-yellow-400">
                <MessageCircle className="w-4 h-4 mr-2" />
                Engage
              </TabsTrigger>
              <TabsTrigger value="create" className="data-[state=active]:bg-pink-400/20 data-[state=active]:text-pink-400">
                <PenTool className="w-4 h-4 mr-2" />
                Create
              </TabsTrigger>
              <TabsTrigger value="manage" className="data-[state=active]:bg-cyan-400/20 data-[state=active]:text-cyan-400">
                <Settings className="w-4 h-4 mr-2" />
                Manage
              </TabsTrigger>
              <TabsTrigger value="design" className="data-[state=active]:bg-purple-400/20 data-[state=active]:text-purple-400">
                <Palette className="w-4 h-4 mr-2" />
                Design
              </TabsTrigger>
            </TabsList>

            <TabsContent value="engage" className="space-y-4">
              <Card className="p-6 bg-muted/30 border-yellow-400/20">
                <h3 className="text-2xl font-bold text-yellow-400 mb-4">Engaging with AI (7 項能力)</h3>
                <div className="space-y-4">
                  {[
                    "Recognize AI's role and influence in different contexts.",
                    "Evaluate whether AI outputs should be accepted, revised, or rejected.",
                    "Examine how predictive AI systems provide recommendations that can inform and limit perspectives.",
                    "Explain how AI could be used to amplify societal biases.",
                    "Describe how AI systems consume energy and natural resources.",
                    "Analyze how well the use of an AI system aligns with ethical principles and human values.",
                    "Connect AI's social and ethical impacts to its technical capabilities and limitations."
                  ].map((competence, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-yellow-400/10 hover:border-yellow-400/30 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-400/20 text-yellow-400 flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{competence}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="create" className="space-y-4">
              <Card className="p-6 bg-muted/30 border-pink-400/20">
                <h3 className="text-2xl font-bold text-pink-400 mb-4">Creating with AI (5 項能力)</h3>
                <div className="space-y-4">
                  {[
                    "Use AI systems to explore new perspectives and approaches that build upon original ideas.",
                    "Visualize, prototype, and combine ideas using different types of AI systems.",
                    "Collaborate with generative AI systems to elicit feedback, refine results, and reflect on thought processes.",
                    "Analyze how AI can safeguard or violate content authenticity and intellectual property.",
                    "Explain how AI systems perform tasks using precise language that avoids anthropomorphism."
                  ].map((competence, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-pink-400/10 hover:border-pink-400/30 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-400/20 text-pink-400 flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{competence}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="manage" className="space-y-4">
              <Card className="p-6 bg-muted/30 border-cyan-400/20">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">Managing AI (5 項能力)</h3>
                <div className="space-y-4">
                  {[
                    "Decide whether to use AI systems based on the nature of the task.",
                    "Decompose a problem based on the capabilities and limitations of both AI systems and humans.",
                    "Direct generative AI systems by providing specific instructions, appropriate context, and evaluation criteria.",
                    "Delegate tasks to AI systems to appropriately automate or augment human workflows.",
                    "Develop and communicate guidelines for using AI systems that align with human values, promote fairness, and prioritize transparency."
                  ].map((competence, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-cyan-400/10 hover:border-cyan-400/30 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-400/20 text-cyan-400 flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{competence}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="design" className="space-y-4">
              <Card className="p-6 bg-muted/30 border-purple-400/20">
                <h3 className="text-2xl font-bold text-purple-400 mb-4">Designing AI (5 項能力)</h3>
                <div className="space-y-4">
                  {[
                    "Describe how AI systems can be designed to support a solution to a community problem.",
                    "Compare the capabilities and limitations of AI systems that follow algorithms created by humans with those that make predictions based on data.",
                    "Collect and curate data that could be used to train an AI model by considering relevance, representation, and potential impact.",
                    "Evaluate AI systems using defined criteria, expected outcomes, and user feedback.",
                    "Describe an AI model's purpose, intended users, and its limitations."
                  ].map((competence, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-background/50 border border-purple-400/10 hover:border-purple-400/30 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-400/20 text-purple-400 flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{competence}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Call to Action - My ECMD Growth Journey */}
        <div className="mb-16 text-center">
          <div className="glass-card p-12 rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
            <h2 className="text-4xl font-display font-bold mb-4 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
              開始記錄您的 AI 成長旅程
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              使用 ECMD 框架記錄您的 AI 學習經驗，追蹤成長進度，與社群分享心得，獲得徽章和認證。
            </p>
            {loading ? (
              <Button size="lg" disabled className="text-lg px-8 py-6">
                載入中...
              </Button>
            ) : isAuthenticated ? (
              <Link href="/my-ecmd-journey">
                <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                  進入我的 ECMD 旅程 <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <a href={getLoginUrl()}>
                <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                  登入開始記錄 <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* ECMD 2x2 Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {journeySteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-8 rounded-2xl border-2 ${step.border} relative overflow-hidden group hover:border-opacity-50 transition-all duration-300`}
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 ${step.bg} opacity-20 group-hover:opacity-30 transition-opacity`} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-xl ${step.bg} ${step.color}`}>
                    <step.icon className="h-10 w-10" />
                  </div>
                  <div>
                    <h2 className={`text-3xl font-display font-bold ${step.color}`}>
                      {step.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {step.id === 'engage' && 'First Contact'}
                      {step.id === 'create' && 'Active Creation'}
                      {step.id === 'manage' && 'Coach & Guide'}
                      {step.id === 'design' && 'Architect Solutions'}
                    </p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  {step.description}
                </p>

                {/* Related Tools Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {step.tools?.map((tool) => (
                    <a 
                      key={tool} 
                      href={`/blueprint#${tool.replace(/\s+/g, '-').toLowerCase()}`}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${step.border} ${step.color} bg-black/30 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1`}
                    >
                      {tool}
                      <span className="opacity-50 text-[10px]">↗</span>
                    </a>
                  ))}
                </div>
                
                {/* Stories */}
                <div className="space-y-3">
                  {step.stories.map((story, i) => (
                    <div 
                      key={i}
                      className={`p-4 rounded-lg bg-black/30 border-l-4 ${step.border.replace('border', 'border-l')}`}
                    >
                      <h4 className="font-bold text-white mb-1 text-sm">{story.title}</h4>
                      <p className="text-xs text-muted-foreground mb-1">{story.content}</p>
                      <span className="text-[10px] font-mono text-white/40">- {story.author}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
