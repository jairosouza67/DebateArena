import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, Square, User, Users, ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

type LobbyPhase = "waiting" | "matched" | "ready";

type DebatePhase = 
  | "lobby"
  | "topic_selection"
  | "opening_a"
  | "opening_b"
  | "rebuttal_a"
  | "rebuttal_b"
  | "closing_a"
  | "closing_b";

const PHASE_NAMES: Record<Exclude<DebatePhase, "lobby">, string> = {
  topic_selection: "Select Your Topic",
  opening_a: "Player 1 Opening",
  opening_b: "Player 2 Opening",
  rebuttal_a: "Player 1 Rebuttal",
  rebuttal_b: "Player 2 Rebuttal",
  closing_a: "Player 1 Closing",
  closing_b: "Player 2 Closing",
};

const PHASE_DURATIONS: Record<Exclude<DebatePhase, "lobby" | "topic_selection">, number> = {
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

interface DebateVsHumanProps {
  onBack: () => void;
}

export const DebateVsHuman = ({ onBack }: DebateVsHumanProps) => {
  const navigate = useNavigate();
  const [lobbyPhase, setLobbyPhase] = useState<LobbyPhase>("waiting");
  const [phase, setPhase] = useState<DebatePhase>("lobby");
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [position, setPosition] = useState<"for" | "against">("for");
  const [playerNumber, setPlayerNumber] = useState<1 | 2>(1);
  const [transcript, setTranscript] = useState("");
  const [opponentName] = useState("Opponent");

  // Simulate matchmaking
  useEffect(() => {
    if (phase === "lobby" && lobbyPhase === "waiting") {
      const matchTimer = setTimeout(() => {
        setLobbyPhase("matched");
        const isPlayer1 = Math.random() > 0.5;
        setPlayerNumber(isPlayer1 ? 1 : 2);
        
        setTimeout(() => {
          setLobbyPhase("ready");
          setTimeout(() => {
            setPhase("topic_selection");
          }, 2000);
        }, 2000);
      }, 3000);

      return () => clearTimeout(matchTimer);
    }
  }, [phase, lobbyPhase]);

  useEffect(() => {
    if (phase === "lobby" || phase === "topic_selection") return;
    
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

  // Lobby screen
  if (phase === "lobby") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-2xl space-y-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <Card className="p-12 text-center space-y-6 bg-gradient-card border-border">
            <div className="flex items-center justify-center gap-2">
              <Users className="w-10 h-10 text-primary" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Finding Opponent
              </h1>
            </div>

            {lobbyPhase === "waiting" && (
              <>
                <Loader2 className="w-16 h-16 mx-auto text-primary animate-spin" />
                <p className="text-muted-foreground text-lg">
                  Searching for a worthy opponent...
                </p>
              </>
            )}

            {lobbyPhase === "matched" && (
              <>
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-semibold text-foreground">Opponent Found!</p>
                  <p className="text-muted-foreground">{opponentName}</p>
                </div>
              </>
            )}

            {lobbyPhase === "ready" && (
              <>
                <Badge variant="default" className="text-lg px-6 py-2 bg-primary">
                  You are Player {playerNumber}
                </Badge>
                <p className="text-xl font-semibold text-primary animate-pulse">
                  Get Ready!
                </p>
              </>
            )}
          </Card>
        </div>
      </div>
    );
  }

  // Topic selection
  if (phase === "topic_selection") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-4xl space-y-8 animate-fade-in">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Select Topic
              </h1>
            </div>
            <p className="text-muted-foreground">
              Both players must agree on a topic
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

  // Debate arena
  const isMyTurn = 
    (playerNumber === 1 && phase.endsWith("_a")) || 
    (playerNumber === 2 && phase.endsWith("_b"));
  const isOpponentTurn = !isMyTurn;

  return (
    <div className="min-h-screen flex flex-col p-4 bg-background">
      {/* Header */}
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Debate Arena</h2>
            <p className="text-sm text-muted-foreground">{selectedTopic}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant="outline" className="border-primary/50 text-primary">
                You are Player {playerNumber}
              </Badge>
              <Badge variant="outline" className="border-secondary/50 text-secondary">
                Arguing {position === "for" ? "FOR" : "AGAINST"}
              </Badge>
            </div>
          </div>
          <Badge variant="secondary" className="bg-primary/20 text-primary">
            {PHASE_NAMES[phase as Exclude<DebatePhase, "lobby">]}
          </Badge>
        </div>
      </div>

      {/* Main arena */}
      <div className="flex-1 container mx-auto flex items-center justify-center">
        <Card className="w-full max-w-2xl p-8 space-y-8 bg-gradient-card border-border shadow-glow-primary">
          {/* Turn indicator */}
          <div className="flex items-center justify-center gap-3">
            <User className="w-6 h-6 text-primary" />
            <span className="text-muted-foreground">
              {isMyTurn ? "Your turn to speak" : `${opponentName} is speaking...`}
            </span>
          </div>

          {/* Timer */}
          <div className="text-center space-y-2">
            <div className={`text-6xl font-bold ${timeLeft <= 10 ? "text-destructive animate-pulse" : "text-primary"}`}>
              {timeLeft}s
            </div>
            <p className="text-muted-foreground">Time remaining</p>
          </div>

          {/* Recording controls - only show for your turn */}
          {isMyTurn && (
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

          {/* Opponent speaking indicator */}
          {isOpponentTurn && (
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center animate-pulse-slow">
                <User className="w-12 h-12 text-secondary" />
              </div>
              <p className="text-sm text-muted-foreground">{opponentName} is speaking...</p>
            </div>
          )}

          {/* Transcript area */}
          <Card className="p-4 min-h-32 bg-background/50 border-border">
            <p className="text-sm text-muted-foreground italic">
              {transcript || "Speech will be transcribed here in real-time"}
            </p>
          </Card>

          {/* Skip button for testing */}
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
