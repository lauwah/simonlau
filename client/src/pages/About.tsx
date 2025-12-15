import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-display font-bold glow-text">
              About the Blueprint
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              The UCC AI Ecosystem Blueprint represents our strategic vision for integrating Artificial Intelligence into the fabric of our educational environment.
            </p>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-3xl space-y-8">
            <section>
              <h2 className="text-2xl font-display font-bold mb-4 text-primary">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                We envision a future where AI is not just a tool, but a partner in learning and creation. Our goal is to transition from a regulation-focused approach to one that fosters creativity, innovation, and ethical usage. By empowering both students and teachers, we aim to build a community of creators who can leverage AI to solve real-world problems.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold mb-4 text-secondary">Strategic Pillars</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold mb-2 text-cyan-400">Student Pillar</h3>
                  <p className="text-sm text-muted-foreground">
                    Guiding students from being passive users to active creators. The journey starts with foundational literacy and progresses to advanced application design, ensuring every student finds their path in the AI era.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold mb-2 text-purple-400">Teacher Pillar</h3>
                  <p className="text-sm text-muted-foreground">
                    Empowering educators to move from efficiency-focused tasks to high-level experience design. We provide the tools and autonomy for teachers to innovate in their curriculum and research.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold mb-4 text-accent">Infrastructure</h2>
              <p className="text-muted-foreground leading-relaxed">
                Built on a foundation of security and privacy. Our on-premise LLM stack and secure sandboxes ensure that innovation happens in a safe environment. We prioritize data protection while providing access to cutting-edge enterprise tools.
              </p>
            </section>
          </div>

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
