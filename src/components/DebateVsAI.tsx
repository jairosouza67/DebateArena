import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, Square, Bot, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

type DebatePhase = 
  | "topic_selection"
  | "opening_a"
  | "opening_b"
  | "rebuttal_a"
  | "rebuttal_b"
  | "closing_a"
  | "closing_b";

const PHASE_NAMES: Record<DebatePhase, string> = {
  topic_selection: "Select Your Topic",
  opening_a: "Your Opening Statement",
  opening_b: "AI Opening Statement",
  rebuttal_a: "Your Rebuttal",
  rebuttal_b: "AI Rebuttal",
  closing_a: "Your Closing Argument",
  closing_b: "AI Closing Argument",
};

const PHASE_DURATIONS: Record<Exclude<DebatePhase, "topic_selection">, number> = {
  opening_a: 60,
  opening_b: 60,
  rebuttal_a: 45,
  rebuttal_b: 45,
  closing_a: 30,
  closing_b: 30,
};

const DEBATE_TOPICS = [
  "Artificial intelligence will do more harm than good",
  "Social media should be banned for people under 16",
  "Remote work is better than office work",
  "Climate change is the biggest threat to humanity",
  "Technology is making us less social",
];

interface DebateVsAIProps {
  onBack: () => void;
}

export const DebateVsAI = ({ onBack }: DebateVsAIProps) => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<DebatePhase>("topic_selection");
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [position, setPosition] = useState<"for" | "against">("for");
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    if (phase === "topic_selection") return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handlePhaseComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, timeLeft]);

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    const randomPosition = Math.random() > 0.5 ? "for" : "against";
    setPosition(randomPosition);
    setPhase("opening_a");
    setTimeLeft(PHASE_DURATIONS.opening_a);
  };

  const handlePhaseComplete = () => {
    const phaseOrder: DebatePhase[] = [
      "opening_a",
      "opening_b",
      "rebuttal_a",
      "rebuttal_b",
      "closing_a",
      "closing_b",
    ];
    
    const currentIndex = phaseOrder.indexOf(phase as any);
    if (currentIndex < phaseOrder.length - 1) {
      const nextPhase = phaseOrder[currentIndex + 1];
      setPhase(nextPhase);
      setTimeLeft(PHASE_DURATIONS[nextPhase]);
      setTranscript("");
      
      // Simulate AI speaking
      if (nextPhase.endsWith("_b")) {
        setTimeout(() => {
          setTranscript("AI is presenting their argument...");
        }, 1000);
      }
    } else {
      navigate("/results");
    }
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setTranscript("Listening to your argument...");
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  if (phase === "topic_selection") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-4xl space-y-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Bot className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Debate vs AI
              </h1>
            </div>
            <p className="text-muted-foreground">
              Select a topic to begin your debate
            </p>
          </div>

          <div className="grid gap-4">
            {DEBATE_TOPICS.map((topic) => (
              <Card
                key={topic}
                className="p-6 cursor-pointer hover:border-primary transition-all bg-gradient-card border-border group"
                onClick={() => handleTopicSelect(topic)}
              >
                <p className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                  {topic}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isAITurn = phase.endsWith("_b");
  const isPlayerTurn = phase.endsWith("_a");

  return (
    <div className="min-h-screen flex flex-col p-4 bg-background">
      {/* Header */}
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Debate Arena</h2>
            <p className="text-sm text-muted-foreground">{selectedTopic}</p>
            <Badge variant="outline" className="border-primary/50 text-primary mt-2">
              You are arguing {position === "for" ? "FOR" : "AGAINST"}
            </Badge>
          </div>
          <Badge variant="secondary" className="bg-primary/20 text-primary">
            {PHASE_NAMES[phase]}
          </Badge>
        </div>
      </div>

      {/* Main arena */}
      <div className="flex-1 container mx-auto flex items-center justify-center">
        <Card className="w-full max-w-2xl p-8 space-y-8 bg-gradient-card border-border shadow-glow-primary">
          {/* Opponent indicator */}
          <div className="flex items-center justify-center gap-3">
            <Bot className="w-6 h-6 text-primary" />
            <span className="text-muted-foreground">
              {isAITurn ? "AI is speaking..." : "Your turn to speak"}
            </span>
          </div>

          {/* Timer */}
          <div className="text-center space-y-2">
            <div className={`text-6xl font-bold ${timeLeft <= 10 ? "text-destructive animate-pulse" : "text-primary"}`}>
              {timeLeft}s
            </div>
            <p className="text-muted-foreground">Time remaining</p>
          </div>

          {/* Recording controls - only show for player turns */}
          {isPlayerTurn && (
            <div className="flex flex-col items-center gap-4">
              {!isRecording ? (
                <Button
                  size="lg"
                  onClick={handleStartRecording}
                  className="w-24 h-24 rounded-full bg-accent hover:bg-accent/90 shadow-glow-accent"
                >
                  <Mic className="w-10 h-10" />
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={handleStopRecording}
                  variant="destructive"
                  className="w-24 h-24 rounded-full animate-pulse"
                >
                  <Square className="w-10 h-10" />
                </Button>
              )}
              
              <p className="text-sm text-muted-foreground">
                {isRecording ? "Recording... Click to stop" : "Click to start recording"}
              </p>
            </div>
          )}

          {/* AI speaking indicator */}
          {isAITurn && (
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-slow">
                <Bot className="w-12 h-12 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">AI is presenting their argument...</p>
            </div>
          )}

          {/* Transcript area */}
          <Card className="p-4 min-h-32 bg-background/50 border-border">
            <p className="text-sm text-muted-foreground italic">
              {transcript || "Your speech will be transcribed here in real-time"}
            </p>
          </Card>

          {/* Skip button */}
          <Button
            variant="ghost"
            onClick={handlePhaseComplete}
            className="w-full"
          >
            Skip to Next Phase
          </Button>
        </Card>
      </div>
    </div>
  );
};
