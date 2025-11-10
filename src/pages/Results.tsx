import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, TrendingUp, MessageSquare, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Results = () => {
  const navigate = useNavigate();

  // Mock data - will be replaced with real results
  const results = {
    winner: "Player A",
    playerA: {
      name: "You",
      scores: {
        grammar: 8.5,
        coherence: 7.8,
        rhetoric: 8.2,
      },
      totalScore: 8.17,
    },
    playerB: {
      name: "AI Opponent",
      scores: {
        grammar: 7.9,
        coherence: 7.5,
        rhetoric: 7.6,
      },
      totalScore: 7.67,
    },
    feedback: {
      strengths: [
        "Excellent use of transitional phrases",
        "Strong opening statement with clear thesis",
        "Good time management throughout phases",
      ],
      improvements: [
        "Consider using more varied vocabulary",
        "Work on responding directly to opponent's points",
        "Practice maintaining consistent volume",
      ],
    },
  };

  const ScoreCard = ({ 
    player, 
    isWinner 
  }: { 
    player: typeof results.playerA, 
    isWinner: boolean 
  }) => (
    <Card className={`p-6 bg-gradient-card border-border ${isWinner ? 'shadow-glow-primary' : ''}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-foreground">{player.name}</h3>
          {isWinner && (
            <Badge className="bg-accent text-accent-foreground">
              <Trophy className="w-3 h-3 mr-1" />
              Winner
            </Badge>
          )}
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Grammar & Vocabulary</span>
              <span className="text-foreground font-semibold">{player.scores.grammar}/10</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${player.scores.grammar * 10}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Coherence & Structure</span>
              <span className="text-foreground font-semibold">{player.scores.coherence}/10</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-secondary h-2 rounded-full transition-all"
                style={{ width: `${player.scores.coherence * 10}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Rhetoric & Fluency</span>
              <span className="text-foreground font-semibold">{player.scores.rhetoric}/10</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all"
                style={{ width: `${player.scores.rhetoric * 10}%` }}
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Overall Score</span>
            <span className="text-2xl font-bold text-foreground">{player.totalScore}/10</span>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="container mx-auto max-w-6xl py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Debate Results
          </h1>
          <p className="text-muted-foreground">AI analysis of your performance</p>
        </div>

        {/* Scores comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          <ScoreCard 
            player={results.playerA} 
            isWinner={results.winner === "Player A"} 
          />
          <ScoreCard 
            player={results.playerB} 
            isWinner={results.winner === "Player B"} 
          />
        </div>

        {/* Feedback sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-gradient-card border-border">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Strengths</h3>
              </div>
              <ul className="space-y-2">
                {results.feedback.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold text-foreground">Areas to Improve</h3>
              </div>
              <ul className="space-y-2">
                {results.feedback.improvements.map((improvement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-1">•</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate("/arena")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Debate Again
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate("/")}
            className="border-border hover:bg-card"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Results;
