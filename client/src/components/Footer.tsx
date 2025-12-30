import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm py-12 mt-auto">
      <div className="container grid gap-8 md:grid-cols-4">
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold">UCC AI Blueprint</h3>
          <p className="text-sm text-muted-foreground">
            Empowering students and teachers through AI innovation. From Regulation to Creation.
          </p>
        </div>
        
        <div>
          <h4 className="font-medium mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/blueprint" className="hover:text-primary transition-colors">Blueprint</Link></li>
            <li><Link href="/growth-journey" className="hover:text-primary transition-colors">Growth Journey</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://rootedgame-8eyfhlak.manus.space/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">AI Vocab Platform</a></li>
            <li><a href="https://ai-lauwah.base44.app/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">AI Usage</a></li>
            <li><Link href="/digital-education-policy" className="hover:text-primary transition-colors">數字教育政策</Link></li>
            <li><Link href="/funding" className="hover:text-primary transition-colors">政府撥款計劃</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>ai@ucc.edu.hk</li>
            <li>WA +85296787012</li>
            <li>FB/IG@ucc1974</li>
          </ul>
        </div>
      </div>
      
      <div className="container mt-12 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
        © 2025 UCC. All rights reserved.
      </div>
    </footer>
  );
}
