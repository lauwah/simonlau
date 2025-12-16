import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Blueprint", path: "/blueprint" },
    { name: "Growth Journey", path: "/growth-journey" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-display text-xl font-bold tracking-tighter">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600" />
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              UCC AI Blueprint
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === item.path
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.name}
              </a>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://ai-lauwah.base44.app/" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" className="hidden sm:flex hover:bg-white/5 text-primary hover:text-primary/80">
              AI Apps
            </Button>
          </a>
          <Button variant="outline" className="hidden sm:flex border-white/10 hover:bg-white/5">
            Contact Us
          </Button>
        </div>
      </div>
    </nav>
  );
}
