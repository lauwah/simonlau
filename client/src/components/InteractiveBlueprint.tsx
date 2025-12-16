import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, X, Clock } from "lucide-react";

// Countdown Timer Component
function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-2 mt-4 p-3 bg-black/30 rounded-lg border border-white/10">
      <div className="flex items-center gap-2 text-primary">
        <Clock className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Launching in:</span>
      </div>
      <div className="flex gap-2 text-sm font-mono">
        <div className="flex flex-col items-center">
          <span className="font-bold text-white">{timeLeft.days}</span>
          <span className="text-[10px] text-muted-foreground">DAYS</span>
        </div>
        <span className="text-muted-foreground">:</span>
        <div className="flex flex-col items-center">
          <span className="font-bold text-white">{timeLeft.hours.toString().padStart(2, '0')}</span>
          <span className="text-[10px] text-muted-foreground">HRS</span>
        </div>
        <span className="text-muted-foreground">:</span>
        <div className="flex flex-col items-center">
          <span className="font-bold text-white">{timeLeft.minutes.toString().padStart(2, '0')}</span>
          <span className="text-[10px] text-muted-foreground">MIN</span>
        </div>
        <span className="text-muted-foreground">:</span>
        <div className="flex flex-col items-center">
          <span className="font-bold text-white">{timeLeft.seconds.toString().padStart(2, '0')}</span>
          <span className="text-[10px] text-muted-foreground">SEC</span>
        </div>
      </div>
    </div>
  );
}

// Define the hotspot data structure
interface Hotspot {
  id: string;
  title: string;
  category: "Student" | "Teacher" | "Infrastructure";
  top: string; // Percentage
  left: string; // Percentage
  width: string; // Percentage
  height: string; // Percentage
  description: string;
  details: string[];
  tags: string[];
  link?: {
    text: string;
    url: string;
  };
  launchDate?: string; // Format: YYYY-MM-DD
}

const hotspots: Hotspot[] = [
  // Student Pillar
  {
    id: "student-foundation",
    title: "AI English Platform",
    category: "Student",
    top: "62%",
    left: "10%",
    width: "18%",
    height: "12%",
    description: "Foundation for All Students. Focus on Vocabulary Building.",
    details: [
      "Target: All Students",
      "Goal: Create & Vocab Builder",
      "Role: Foundation Layer",
      "Launch: July 2025"
    ],
    tags: ["Foundation", "Vocab", "July 2025"]
  },
  {
    id: "student-junior",
    title: "Pave Core (On-premise)",
    category: "Student",
    top: "50%",
    left: "20%",
    width: "18%",
    height: "12%",
    description: "Junior Forms engagement through Student-Led Learning.",
    details: [
      "Target: Junior Forms",
      "Goal: Engage & Student-Led Learning",
      "Tech: On-premise Solution",
      "Launch: Jan 2026"
    ],
    tags: ["Junior", "Engage", "Jan 2026"],
    launchDate: "2026-01-01"
  },
  {
    id: "student-literacy",
    title: "LexStory (Media Literacy)",
    category: "Student",
    top: "38%",
    left: "30%",
    width: "18%",
    height: "12%",
    description: "Selected Literacy program focusing on Visual Storytelling.",
    details: [
      "Target: Literacy (Selected)",
      "Goal: Engage & Create",
      "Outcome: Visual Storytelling",
      "Launch: Nov 2025"
    ],
    tags: ["Literacy", "Storytelling", "Nov 2025"]
  },
  {
    id: "student-senior",
    title: "Pave Vibestudio",
    category: "Student",
    top: "26%",
    left: "40%",
    width: "18%",
    height: "12%",
    description: "Senior/Advanced level App Design. Building without Limits.",
    details: [
      "Target: Senior/Advanced",
      "Goal: Design & Build",
      "Concept: Build without Limits",
      "Launch: Jan 2026"
    ],
    tags: ["Advanced", "App Design", "Jan 2026"],
    launchDate: "2026-01-01"
  },

  // Teacher Pillar
  {
    id: "teacher-efficiency",
    title: "Kuse.ai (AI Workspace)",
    category: "Teacher",
    top: "22%",
    left: "55%",
    width: "18%",
    height: "10%",
    description: "Efficiency tool for teachers to Create & Manage.",
    details: [
      "Focus: Efficiency",
      "Action: Create & Manage",
      "Tool: AI Workspace",
      "Launch: Sept 2025"
    ],
    tags: ["Efficiency", "Management", "Sept 2025"],
    link: {
      text: "Visit Kuse.ai",
      url: "https://kuse.ai/"
    }
  },
  {
    id: "teacher-experience",
    title: "Estha.ai (Persona Experience)",
    category: "Teacher",
    top: "33%",
    left: "60%",
    width: "18%",
    height: "10%",
    description: "Experience Design focusing on Persona Experience. Now evolving into a Personal AI running locally.",
    details: [
      "Focus: Experience Design",
      "Action: Create & Design",
      "Evolution: Personal AI Experience",
      "New: Native Mac Application",
      "Launch: April 2025"
    ],
    tags: ["Design", "Persona", "On-premise", "Mac App", "April 2025"],
    link: {
      text: "Visit Estha.ai",
      url: "https://estha.ai/"
    }
  },
  {
    id: "teacher-assessment",
    title: "Exampedite (Assessment Chain)",
    category: "Teacher",
    top: "44%",
    left: "65%",
    width: "18%",
    height: "10%",
    description: "Assessment tool chain to Engage & Create.",
    details: [
      "Focus: Assessment",
      "Action: Engage & Create",
      "Tool: Assessment Chain",
      "Launch: Oct 2025"
    ],
    tags: ["Assessment", "Engage", "Oct 2025"],
    link: {
      text: "Visit Exampedite",
      url: "https://www.instagram.com/exampedite.ai/"
    }
  },
  {
    id: "teacher-research",
    title: "Google Gemini Enterprise",
    category: "Teacher",
    top: "55%",
    left: "70%",
    width: "18%",
    height: "10%",
    description: "High-End Research & Design capabilities.",
    details: [
      "Focus: High-End Research",
      "Action: Deep Research & Design",
      "Platform: Enterprise Grade",
      "Launch: Jan 2026"
    ],
    tags: ["Research", "Enterprise", "Jan 2026"],
    launchDate: "2026-01-01"
  },
  {
    id: "teacher-autonomy",
    title: "Subject-based Adoption",
    category: "Teacher",
    top: "66%",
    left: "75%",
    width: "18%",
    height: "10%",
    description: "Departmental Policy for Autonomy.",
    details: [
      "Focus: Autonomy",
      "Policy: Departmental Policy",
      "Scope: Subject-based"
    ],
    tags: ["Autonomy", "Policy"]
  },

  // Infrastructure
  {
    id: "infra-llm",
    title: "On-premise LLM Stack",
    category: "Infrastructure",
    top: "78%",
    left: "35%",
    width: "20%",
    height: "15%",
    description: "Mac Studio based Safe Sandbox. Privacy First.",
    details: [
      "Hardware: Mac Studio",
      "Feature: Safe Sandbox",
      "Priority: Privacy First",
      "Launch: Jan 2026"
    ],
    tags: ["Infrastructure", "Privacy", "Jan 2026"],
    launchDate: "2026-01-01"
  },
  {
    id: "infra-admin",
    title: "eClass PIA (Comprehensive AI)",
    category: "Infrastructure",
    top: "78%",
    left: "58%",
    width: "15%",
    height: "15%",
    description: "Comprehensive AI tool empowering teachers to CREATE teaching resources. Beyond admin efficiency, PIA enables teachers to Gen (generate) diverse educational materials.",
    details: [
      "🎯 Role: Comprehensive AI Assistant for Teachers",
      "📋 Admin: Smart Administration & Efficiency",
      "🎵 Gen Audio: 聆聽錄音生成助理",
      "🖼️ Gen Image: 圖像編輯小工具",
      "📝 Gen Worksheet: 工作紙製作助手",
      "🎬 Gen Media Summary: 教學影音摘要助手",
      "🎮 Gen Interactive Material: 互動材料製作助手",
      "📊 Gen Infographic: 圖表製作助手",
      "📹 Gen Video Subtitle: 影片字幕小幫手",
      "Launch: Jan 2025 (Active)"
    ],
    tags: ["Gen Audio", "Gen Image", "Gen Worksheet", "Gen Media Summary", "Gen Interactive", "Gen Infographic", "Gen Subtitle"]
  },
];

export default function InteractiveBlueprint() {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [activeConnection, setActiveConnection] = useState<string | null>(null);

  // Handle URL hash for direct linking
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '');
    if (hash && !selectedHotspot) {
      // Create a mapping for tool names to hotspot IDs
      const toolToIdMap: Record<string, string> = {
        "ai-english-platform": "student-foundation",
        "pave-core": "student-junior",
        "lexstory": "student-literacy",
        "pave-vibestudio": "student-senior",
        "kuse.ai": "teacher-efficiency",
        "estha.ai": "teacher-experience",
        "exampedite": "teacher-assessment",
        "google-gemini-enterprise": "teacher-research",
        "eclass-pia": "infra-admin",
        "on-premise-llm-stack": "infra-llm"
      };

      const targetId = toolToIdMap[hash] || hash;
      const targetHotspot = hotspots.find(h => h.id === targetId || h.title.toLowerCase().replace(/\s+/g, '-') === hash);
      
      if (targetHotspot) {
        setSelectedHotspot(targetHotspot);
        // Clear hash to prevent reopening on refresh
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }

  // Define connections from Infrastructure to Apps
  const llmConnections = [
    { from: "infra-llm", to: "student-junior", color: "from-blue-500 to-orange-400" }, // To Pave Core
    { from: "infra-llm", to: "student-senior", color: "from-blue-500 to-yellow-400" }, // To Pave Vibestudio
    { from: "infra-llm", to: "teacher-experience", color: "from-blue-500 to-purple-400" }, // To Estha.ai
  ];

  // eClass PIA connections to Teacher Pillar - showing comprehensive AI support
  const piaConnections = [
    { from: "infra-admin", to: "teacher-efficiency", color: "from-green-500 to-blue-400" }, // To Kuse.ai
    { from: "infra-admin", to: "teacher-experience", color: "from-green-500 to-purple-400" }, // To Estha.ai
    { from: "infra-admin", to: "teacher-assessment", color: "from-green-500 to-red-400" }, // To Exampedite
    { from: "infra-admin", to: "teacher-research", color: "from-green-500 to-yellow-400" }, // To Gemini
  ];

  const getHotspotCenter = (id: string) => {
    const hotspot = hotspots.find(h => h.id === id);
    if (!hotspot) return { x: 0, y: 0 };
    
    const top = parseFloat(hotspot.top);
    const left = parseFloat(hotspot.left);
    const width = parseFloat(hotspot.width);
    const height = parseFloat(hotspot.height);
    
    return {
      x: left + width / 2,
      y: top + height / 2
    };
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/40 backdrop-blur-sm">
      {/* Image Container */}
      <div className="relative aspect-[16/9] w-full">
        <img
          src="/images/ucc-blueprint-diagram.png"
          alt="UCC AI Ecosystem Blueprint"
          className="w-full h-full object-contain"
        />

        {/* Connections Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <AnimatePresence>
            {/* LLM Stack Connections */}
            {activeConnection === "infra-llm" && llmConnections.map((conn) => {
              const start = getHotspotCenter(conn.from);
              const end = getHotspotCenter(conn.to);
              
              return (
                <g key={`${conn.from}-${conn.to}`}>
                  <motion.path
                    d={`M ${start.x}% ${start.y}% Q ${start.x}% ${(start.y + end.y)/2}% ${end.x}% ${end.y}%`}
                    fill="none"
                    stroke="url(#gradient-beam)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  {/* Glowing endpoint */}
                  <motion.circle
                    cx={`${end.x}%`}
                    cy={`${end.y}%`}
                    r="6"
                    fill="white"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </g>
              );
            })}
            {/* eClass PIA Connections - Green energy beams to Teacher Pillar */}
            {activeConnection === "infra-admin" && piaConnections.map((conn) => {
              const start = getHotspotCenter(conn.from);
              const end = getHotspotCenter(conn.to);
              
              return (
                <g key={`${conn.from}-${conn.to}`}>
                  <motion.path
                    d={`M ${start.x}% ${start.y}% Q ${(start.x + end.x)/2}% ${start.y}% ${end.x}% ${end.y}%`}
                    fill="none"
                    stroke="url(#gradient-beam-pia)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  {/* Glowing endpoint */}
                  <motion.circle
                    cx={`${end.x}%`}
                    cy={`${end.y}%`}
                    r="6"
                    fill="#22c55e"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </g>
              );
            })}
          </AnimatePresence>
          <defs>
            <linearGradient id="gradient-beam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="gradient-beam-pia" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        {/* Hotspots Overlay */}
        <div className="absolute inset-0 z-10">
          {hotspots.map((hotspot) => (
            <motion.button
              key={hotspot.id}
              className="absolute group cursor-pointer"
              onMouseEnter={() => setActiveConnection(hotspot.id)}
              onMouseLeave={() => setActiveConnection(null)}
              style={{
                top: hotspot.top,
                left: hotspot.left,
                width: hotspot.width,
                height: hotspot.height,
              }}
              onClick={() => setSelectedHotspot(hotspot)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Pulse Effect - Always visible but subtle, stronger on hover */}
              <span className="absolute inset-0 rounded-lg bg-white/5 border-2 border-white/20 group-hover:bg-white/15 group-hover:border-white/60 transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]" />
              
              {/* Center Pulse Marker */}
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-primary/80 border-2 border-white"></span>
              </span>

              {/* Label (Visible on Hover) */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                <Badge variant="secondary" className="bg-black/80 text-white border-white/20 backdrop-blur-md">
                  Click for details
                </Badge>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selectedHotspot} onOpenChange={(open) => !open && setSelectedHotspot(null)}>
        <DialogContent className="sm:max-w-[500px] bg-slate-900/95 border-white/10 backdrop-blur-xl text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-bold flex items-center gap-3">
              {selectedHotspot?.title}
              {selectedHotspot?.category === "Student" && <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">Student</Badge>}
              {selectedHotspot?.category === "Teacher" && <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">Teacher</Badge>}
              {selectedHotspot?.category === "Infrastructure" && <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">Infra</Badge>}
            </DialogTitle>
            <DialogDescription className="text-slate-300 text-base mt-2">
              {selectedHotspot?.description}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Key Features</h4>
              <ul className="space-y-2">
                {selectedHotspot?.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <ChevronRight className="h-4 w-4 text-primary mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
              {selectedHotspot?.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-white/20 text-slate-300">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Countdown Timer for Future Launches */}
          {selectedHotspot?.launchDate && new Date(selectedHotspot.launchDate) > new Date() && (
            <CountdownTimer targetDate={selectedHotspot.launchDate} />
          )}

          <div className="mt-6 flex justify-between items-center">
            {selectedHotspot?.link ? (
              <a 
                href={selectedHotspot.link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary/80 hover:underline flex items-center gap-1"
              >
                {selectedHotspot.link.text} <ChevronRight className="h-3 w-3" />
              </a>
            ) : (
              <div />
            )}
            <Button onClick={() => setSelectedHotspot(null)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
