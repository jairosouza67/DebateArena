import { Button } from "@/components/ui/button";
import { Mic, Trophy, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-primary/20 shadow-glow-primary">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">The Coherence Challenge</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl">
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Debate Arena
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
            Sharpen your English fluency and argumentation through competitive debates. 
            Face opponents, get AI-powered feedback, and master the art of persuasion.
          </p>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-8">
            <div className="p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-all">
              <Mic className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Voice Recording</h3>
              <p className="text-sm text-muted-foreground">
                Speak naturally and let AI transcribe and analyze your arguments
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-card border border-border hover:border-secondary/50 transition-all">
              <Trophy className="w-8 h-8 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">AI Judging</h3>
              <p className="text-sm text-muted-foreground">
                Get detailed feedback on grammar, coherence, and rhetoric
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-card border border-border hover:border-accent/50 transition-all">
              <Zap className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Compete & Learn</h3>
              <p className="text-sm text-muted-foreground">
                Challenge AI or human opponents in structured 6-phase debates
              </p>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary"
              onClick={() => navigate("/arena")}
            >
              Start Debating
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-card"
            >
              How It Works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
