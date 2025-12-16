import { motion } from "framer-motion";
import { MessageCircle, Settings, PenTool, Palette } from "lucide-react";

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
    tools: ["LexStory", "Kuse.ai", "Exampedite"],
    stories: [
      {
        title: "Visual Storytelling",
        content: "Students using LexStory to create compelling visual narratives and media projects.",
        author: "Media Class"
      },
      {
        title: "Resource Generation",
        content: "Teachers creating customized learning materials and assessments using Kuse.ai.",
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
    tools: ["eClass PIA", "Kuse.ai", "Pave Core"],
    stories: [
      {
        title: "Workflow Optimization",
        content: "Admin staff using eClass PIA to streamline school operations and data management.",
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
