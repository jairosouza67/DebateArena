import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DebateVsAI } from "@/components/DebateVsAI";
import { DebateVsHuman } from "@/components/DebateVsHuman";


const Arena = () => {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<"ai" | "human" | null>(null);

  const handleModeSelect = (mode: "ai" | "human") => {
    setSelectedMode(mode);
  };

  const handleBack = () => {
    setSelectedMode(null);
  };

  // Show AI debate screen
  if (selectedMode === "ai") {
    return <DebateVsAI onBack={handleBack} />;
  }

  // Show Human debate screen
  if (selectedMode === "human") {
    return <DebateVsHuman onBack={handleBack} />;
  }

  // Mode selection screen
  if (!selectedMode) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-4xl space-y-8 animate-slide-up">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Choose Your Opponent
            </h1>
            <p className="text-muted-foreground">
              Select a debate mode to begin
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              className="p-8 cursor-pointer hover:border-primary transition-all bg-gradient-card border-border group"
              onClick={() => handleModeSelect("ai")}
            >
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <Bot className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Debate vs AI</h3>
                <p className="text-muted-foreground">
                  Practice against our advanced AI opponent. Perfect for solo training and skill development.
                </p>
                <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                  Recommended for beginners
                </Badge>
              </div>
            </Card>

            <Card 
              className="p-8 cursor-pointer hover:border-accent transition-all bg-gradient-card border-border group"
              onClick={() => handleModeSelect("human")}
            >
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all">
                  <User className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Debate vs Human</h3>
                <p className="text-muted-foreground">
                  Challenge a real opponent online. Test your skills in competitive, authentic debates.
                </p>
                <Badge variant="outline" className="border-accent/50 text-accent">
                  Coming Soon
                </Badge>
              </div>
            </Card>
          </div>

          <div className="text-center">
            <Button variant="ghost" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Arena;
