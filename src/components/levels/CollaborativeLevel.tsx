import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Textarea } from "../ui/textarea";
import {
  Users,
  MessageCircle,
  Trophy,
  Clock,
  Send,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  online: boolean;
}

interface CollaborativeTask {
  id: string;
  type:
    | "team-submission"
    | "debate"
    | "multiplayer-trivia"
    | "peer-review";
  title: string;
  description: string;
  points: number;
  data: any;
}

interface CollaborativeLevelProps {
  levelData: {
    title: string;
    description: string;
    teamMembers: TeamMember[];
    tasks: CollaborativeTask[];
    timeLimit?: number;
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function CollaborativeLevel({
  levelData,
  onComplete,
  onExit,
}: CollaborativeLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [messages, setMessages] = useState<
    Array<{ sender: string; text: string; time: string }>
  >([]);
  const [newMessage, setNewMessage] = useState("");
  const [submissions, setSubmissions] = useState<
    Record<string, any>
  >({});
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(
    levelData.timeLimit || 0,
  );
  const [showResult, setShowResult] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const progress =
    ((currentTaskIndex + 1) / levelData.tasks.length) * 100;
  const totalPoints = levelData.tasks.reduce(
    (sum, t) => sum + t.points,
    0,
  );

  useEffect(() => {
    if (!levelData.timeLimit || showResult) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [levelData.timeLimit, showResult]);

  useEffect(() => {
    // Simulate team member activity
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const member =
          levelData.teamMembers[
            Math.floor(
              Math.random() * levelData?.teamMembers?.length,
            )
          ];
        const sampleMessages = [
          "I think we should focus on the main points",
          "Great idea! Let's collaborate on this",
          "I'm working on my part now",
          "Can someone review my section?",
          "Almost done with my contribution",
        ];
        addMessage(
          member.name,
          sampleMessages[
            Math.floor(Math.random() * sampleMessages.length)
          ],
        );
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const addMessage = (sender: string, text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        sender,
        text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    addMessage("You", newMessage);
    setNewMessage("");
  };

  const handleSubmitTask = (submission: any) => {
    setSubmissions({
      ...submissions,
      [currentTask.id]: submission,
    });
    setScore(score + currentTask.points);

    if (currentTaskIndex < levelData.tasks.length - 1) {
      setTimeout(() => {
        setCurrentTaskIndex(currentTaskIndex + 1);
      }, 1000);
    } else {
      setTimeout(() => {
        handleFinish();
      }, 1000);
    }
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  const renderTask = () => {
    switch (currentTask.type) {
      case "team-submission":
        return (
          <TeamSubmission
            task={currentTask}
            onSubmit={handleSubmitTask}
          />
        );
      case "peer-review":
        return (
          <PeerReview
            task={currentTask}
            onSubmit={handleSubmitTask}
          />
        );
      case "debate":
        return (
          <DebateTask
            task={currentTask}
            onSubmit={handleSubmitTask}
          />
        );
      default:
        return null;
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              passed ? "bg-green-100" : "bg-orange-100"
            }`}
          >
            <Trophy
              className={`w-10 h-10 ${passed ? "text-green-600" : "text-orange-600"}`}
            />
          </div>
          <h2 className="mb-2">Team Challenge Complete! 🤝</h2>
          <p className="text-4xl mb-2">
            {finalScore.toFixed(0)}%
          </p>
          <p className="text-muted-foreground mb-6">
            Team Score: {score} / {totalPoints} points
          </p>
          <Button onClick={onExit} className="w-full">
            {passed ? "Continue" : "Try Again"}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3>{levelData.title}</h3>
              <p className="text-sm text-muted-foreground">
                Team Challenge
              </p>
            </div>
          </div>
          {levelData.timeLimit && (
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-full ${
                timeRemaining < 60
                  ? "bg-red-50 text-red-600"
                  : "bg-gray-100 text-foreground"
              }`}
            >
              <Clock className="w-4 h-4" />
              <span className="font-mono">
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4">
        {/* Main Task Area */}
        <div className="lg:col-span-2">
          <div className="mb-4">
            <h4 className="mb-2">{currentTask.title}</h4>
            <p className="text-sm text-muted-foreground mb-4">
              {currentTask.description}
            </p>
            <Badge variant="outline">
              {currentTask.points} points
            </Badge>
          </div>

          {renderTask()}
        </div>

        {/* Team Panel */}
        <div className="space-y-4">
          {/* Team Members */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="text-sm mb-3">Team Members</h4>
            <div className="space-y-2">
              {levelData?.teamMembers?.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">
                      {member.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                  <div
                    className={`w-2 h-2 rounded-full ${member.online ? "bg-green-500" : "bg-gray-300"}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Team Chat */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle className="w-4 h-4 text-green-600" />
              <h4 className="text-sm">Team Chat</h4>
            </div>

            <div className="bg-white rounded-lg p-3 h-48 overflow-y-auto mb-3 space-y-2">
              {messages?.map((msg, index) => (
                <div
                  key={index}
                  className={`text-sm ${msg.sender === "You" ? "text-right" : ""}`}
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-lg ${
                      msg.sender === "You"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    <p className="text-xs opacity-70">
                      {msg.sender}
                    </p>
                    <p>{msg.text}</p>
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && handleSendMessage()
                }
                placeholder="Message team..."
                className="flex-1 px-3 py-2 border rounded-lg text-sm"
              />
              <Button size="sm" onClick={handleSendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button
          onClick={onExit}
          variant="outline"
          className="w-full"
        >
          Exit Team Challenge
        </Button>
      </div>
    </div>
  );
}

// Team Submission Component
function TeamSubmission({
  task,
  onSubmit,
}: {
  task: CollaborativeTask;
  onSubmit: (data: any) => void;
}) {
  const [answer, setAnswer] = useState("");

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          Work together with your team to complete this task.
          Use the chat to coordinate!
        </p>
      </div>

      <Textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your team's answer here..."
        rows={8}
        className="resize-none"
      />

      <Button
        onClick={() => onSubmit({ answer })}
        disabled={!answer.trim()}
        className="w-full"
      >
        Submit Team Answer
      </Button>
    </div>
  );
}

// Peer Review Component
function PeerReview({
  task,
  onSubmit,
}: {
  task: CollaborativeTask;
  onSubmit: (data: any) => void;
}) {
  const [ratings, setRatings] = useState<
    Record<string, "positive" | "negative" | null>
  >({});
  const submissions = task.data.submissions || [];

  const handleRate = (
    submissionId: string,
    rating: "positive" | "negative",
  ) => {
    setRatings({ ...ratings, [submissionId]: rating });
  };

  const allReviewed = submissions.every(
    (s: any) => ratings[s.id],
  );

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-900">
          Review your team members' submissions and provide
          feedback
        </p>
      </div>

      {submissions?.map((submission: any) => (
        <div
          key={submission.id}
          className="bg-white border rounded-xl p-4"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm mb-1">
                <strong>{submission.author}</strong>
              </p>
              <p className="text-sm text-muted-foreground">
                {submission.content}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant={
                ratings[submission.id] === "positive"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                handleRate(submission.id, "positive")
              }
              className={
                ratings[submission.id] === "positive"
                  ? "bg-green-600"
                  : ""
              }
            >
              <ThumbsUp className="w-4 h-4 mr-1" />
              Approve
            </Button>
            <Button
              size="sm"
              variant={
                ratings[submission.id] === "negative"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                handleRate(submission.id, "negative")
              }
              className={
                ratings[submission.id] === "negative"
                  ? "bg-red-600"
                  : ""
              }
            >
              <ThumbsDown className="w-4 h-4 mr-1" />
              Needs Work
            </Button>
          </div>
        </div>
      ))}

      <Button
        onClick={() => onSubmit({ ratings })}
        disabled={!allReviewed}
        className="w-full"
      >
        Submit Reviews
      </Button>
    </div>
  );
}

// Debate Task Component
function DebateTask({
  task,
  onSubmit,
}: {
  task: CollaborativeTask;
  onSubmit: (data: any) => void;
}) {
  const [stance, setStance] = useState<
    "for" | "against" | null
  >(null);
  const [argument, setArgument] = useState("");

  return (
    <div className="space-y-4">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <p className="text-sm text-orange-900">
          <strong>Topic:</strong> {task.data.topic}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          variant={stance === "for" ? "default" : "outline"}
          onClick={() => setStance("for")}
          className={stance === "for" ? "bg-green-600" : ""}
        >
          For
        </Button>
        <Button
          variant={stance === "against" ? "default" : "outline"}
          onClick={() => setStance("against")}
          className={stance === "against" ? "bg-red-600" : ""}
        >
          Against
        </Button>
      </div>

      {stance && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Textarea
            value={argument}
            onChange={(e) => setArgument(e.target.value)}
            placeholder={`Present your argument ${stance === "for" ? "in favor" : "against"}...`}
            rows={6}
            className="resize-none"
          />
        </motion.div>
      )}

      <Button
        onClick={() => onSubmit({ stance, argument })}
        disabled={!stance || !argument.trim()}
        className="w-full"
      >
        Submit Argument
      </Button>
    </div>
  );
}