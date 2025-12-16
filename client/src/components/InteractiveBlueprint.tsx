import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, X } from "lucide-react";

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
      "Role: Foundation Layer"
    ],
    tags: ["Foundation", "Vocab"]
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
      "Tech: On-premise Solution"
    ],
    tags: ["Junior", "Engage"]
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
      "Outcome: Visual Storytelling"
    ],
    tags: ["Literacy", "Storytelling"]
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
      "Concept: Build without Limits"
    ],
    tags: ["Advanced", "App Design"]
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
      "Tool: AI Workspace"
    ],
    tags: ["Efficiency", "Management"]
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
      "New: Native Mac Application"
    ],
    tags: ["Design", "Persona", "On-premise", "Mac App"],
    link: {
      text: "Download Mac App",
      url: "https://mac.estha.ai/"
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
      "Tool: Assessment Chain"
    ],
    tags: ["Assessment", "Engage"]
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
      "Platform: Enterprise Grade"
    ],
    tags: ["Research", "Enterprise"]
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
      "Priority: Privacy First"
    ],
    tags: ["Infrastructure", "Privacy"]
  },
  {
    id: "infra-admin",
    title: "eClass PIA (Smart Admin)",
    category: "Infrastructure",
    top: "78%",
    left: "58%",
    width: "15%",
    height: "15%",
    description: "Admin Optimization and Smart Administration.",
    details: [
      "Focus: Admin Optimization",
      "System: Smart Admin",
      "Integration: eClass"
    ],
    tags: ["Admin", "Optimization"]
  }
];

export default function InteractiveBlueprint() {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  return (
    <div className="relative w-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/40 backdrop-blur-sm">
      {/* Image Container */}
      <div className="relative aspect-[16/9] w-full">
        <img
          src="/images/blueprint-original.png"
          alt="UCC AI Ecosystem Blueprint"
          className="w-full h-full object-contain"
        />

        {/* Hotspots Overlay */}
        <div className="absolute inset-0">
          {hotspots.map((hotspot) => (
            <motion.button
              key={hotspot.id}
              className="absolute group cursor-pointer"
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
