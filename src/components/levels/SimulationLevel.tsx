import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Gamepad2, MessageSquare, Trophy, ArrowRight } from 'lucide-react';

interface ScenarioNode {
  id: string;
  type: 'scenario' | 'choice' | 'outcome';
  text: string;
  image?: string;
  choices?: Array<{
    id: string;
    text: string;
    nextNodeId: string;
    points: number;
  }>;
  isEnding?: boolean;
  outcomeType?: 'success' | 'neutral' | 'failure';
}

interface SimulationLevelProps {
  levelData: {
    title: string;
    description: string;
    startNodeId: string;
    nodes: Record<string, ScenarioNode>;
    maxPoints: number;
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function SimulationLevel({ levelData, onComplete, onExit }: SimulationLevelProps) {
  const [currentNodeId, setCurrentNodeId] = useState(levelData.startNodeId);
  const [history, setHistory] = useState<string[]>([levelData.startNodeId]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentNode = levelData.nodes[currentNodeId];
  const progress = (history.length / Object.keys(levelData.nodes).length) * 100;

  const handleChoice = (choice: any) => {
    setScore(score + choice.points);
    setCurrentNodeId(choice.nextNodeId);
    setHistory([...history, choice.nextNodeId]);

    // Check if next node is an ending
    const nextNode = levelData.nodes[choice.nextNodeId];
    if (nextNode.isEnding) {
      setTimeout(() => {
        handleFinish();
      }, 2000);
    }
  };

  const handleFinish = () => {
    const finalScore = (score / levelData.maxPoints) * 100;
    const passed = finalScore >= 50;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  if (showResult) {
    const finalScore = (score / levelData.maxPoints) * 100;
    const passed = finalScore >= 50;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            passed ? 'bg-green-100' : 'bg-orange-100'
          }`}>
            <Trophy className={`w-10 h-10 ${passed ? 'text-green-600' : 'text-orange-600'}`} />
          </div>
          <h2 className="mb-2">Simulation Complete!</h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-6">
            {score} / {levelData.maxPoints} points
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-900">
              You made {history.length} decisions in this scenario
            </p>
          </div>
          <Button onClick={onExit} className="w-full">
            {passed ? 'Continue' : 'Try Again'}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-cyan-600">
      {/* Header */}
      <div className="p-4 bg-white/10 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">{levelData.title}</h3>
              <p className="text-sm text-white/80">Interactive Simulation</p>
            </div>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            Score: {score}
          </Badge>
        </div>
        <Progress value={progress} className="h-1 bg-white/30" />
      </div>

      {/* Scenario Content */}
      <div className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNodeId}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-2xl"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Image if available */}
              {currentNode.image && (
                <div className="aspect-video bg-gray-200">
                  <img 
                    src={currentNode.image} 
                    alt="Scenario" 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                {currentNode.type === 'scenario' && (
                  <div className="flex items-start gap-3 mb-4">
                    <MessageSquare className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <Badge variant="secondary" className="mb-3">Scenario</Badge>
                      <p className="text-lg leading-relaxed">{currentNode.text}</p>
                    </div>
                  </div>
                )}

                {currentNode.type === 'choice' && (
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-3">Decision Point</Badge>
                    <p className="text-lg mb-6">{currentNode.text}</p>
                  </div>
                )}

                {currentNode.type === 'outcome' && (
                  <div className="text-center">
                    <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                      currentNode.outcomeType === 'success' 
                        ? 'bg-green-100' 
                        : currentNode.outcomeType === 'failure'
                        ? 'bg-red-100'
                        : 'bg-blue-100'
                    }`}>
                      <span className="text-3xl">
                        {currentNode.outcomeType === 'success' ? '✓' : 
                         currentNode.outcomeType === 'failure' ? '✗' : 'ℹ'}
                      </span>
                    </div>
                    <Badge variant="secondary" className="mb-3">
                      {currentNode.outcomeType === 'success' ? 'Success' :
                       currentNode.outcomeType === 'failure' ? 'Challenge' : 'Outcome'}
                    </Badge>
                    <p className="text-lg">{currentNode.text}</p>
                  </div>
                )}

                {/* Choices */}
                {currentNode.choices && currentNode.choices.length > 0 && (
                  <div className="space-y-3 mt-6">
                    {currentNode.choices.map((choice) => (
                      <motion.button
                        key={choice.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleChoice(choice)}
                        className="w-full p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl text-left hover:border-blue-400 transition-all group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex-1 pr-4">{choice.text}</span>
                          <div className="flex items-center gap-2">
                            {choice.points > 0 && (
                              <Badge variant="outline" className="text-xs">
                                +{choice.points} pts
                              </Badge>
                            )}
                            <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                )}

                {/* Continue for outcomes */}
                {currentNode.type === 'outcome' && !currentNode.isEnding && currentNode.choices?.[0] && (
                  <Button 
                    onClick={() => handleChoice(currentNode.choices![0])}
                    className="w-full mt-6"
                    size="lg"
                  >
                    Continue
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/10 backdrop-blur-sm">
        <Button onClick={onExit} variant="outline" className="w-full bg-white/20 border-white/30 text-white hover:bg-white/30">
          Exit Simulation
        </Button>
      </div>
    </div>
  );
}
