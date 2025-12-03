import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { 
  MapPin, 
  Trophy, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Lock,
  Compass,
  Lightbulb
} from 'lucide-react';

interface Clue {
  id: string;
  type: 'link-hunt' | 'platform-search' | 'code-decrypt' | 'riddle';
  question: string;
  hint?: string;
  answer: string;
  points: number;
  unlockNext?: string;
}

interface ExplorationLevelProps {
  levelData: {
    title: string;
    description: string;
    clues: Clue[];
    allowHints: boolean;
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function ExplorationLevel({ levelData, onComplete, onExit }: ExplorationLevelProps) {
  const [solvedClues, setSolvedClues] = useState<string[]>([]);
  const [currentClueId, setCurrentClueId] = useState(levelData.clues[0].id);
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [hintsUsed, setHintsUsed] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const currentClue = levelData.clues.find(c => c.id === currentClueId);
  const totalPoints = levelData.clues.reduce((sum, c) => sum + c.points, 0);
  const progress = (solvedClues.length / levelData.clues.length) * 100;

  const handleSubmitAnswer = () => {
    if (!currentClue || !answer.trim()) return;

    const isCorrect = answer.toLowerCase().trim() === currentClue.answer.toLowerCase().trim();

    if (isCorrect) {
      const hintPenalty = hintsUsed.includes(currentClue.id) ? 0.7 : 1;
      const points = Math.floor(currentClue.points * hintPenalty);
      setScore(score + points);
      setSolvedClues([...solvedClues, currentClue.id]);
      setAnswer('');
      setShowHint(false);

      // Find next clue
      const nextClue = levelData.clues.find(
        c => !solvedClues.includes(c.id) && c.id !== currentClue.id
      );

      if (nextClue) {
        setTimeout(() => {
          setCurrentClueId(nextClue.id);
        }, 1500);
      } else {
        setTimeout(() => {
          handleFinish();
        }, 1500);
      }
    }
  };

  const handleUseHint = () => {
    if (currentClue) {
      setShowHint(true);
      setHintsUsed([...hintsUsed, currentClue.id]);
    }
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  const getClueIcon = (type: string) => {
    switch (type) {
      case 'link-hunt':
        return <ExternalLink className="w-5 h-5" />;
      case 'platform-search':
        return <Search className="w-5 h-5" />;
      case 'code-decrypt':
        return <Lock className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center p-6">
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
          <h2 className="mb-2">Hunt Complete! 🗺️</h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-2">
            {score} / {totalPoints} points
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            {solvedClues.length} / {levelData.clues.length} clues solved
          </p>
          {hintsUsed.length > 0 && (
            <p className="text-sm text-orange-600 mb-6">
              {hintsUsed.length} hint{hintsUsed.length > 1 ? 's' : ''} used (-30% points per hint)
            </p>
          )}
          <Button onClick={onExit} className="w-full">
            {passed ? 'Continue' : 'Try Again'}
          </Button>
        </motion.div>
      </div>
    );
  }

  if (!currentClue) return null;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3>{levelData.title}</h3>
              <p className="text-sm text-muted-foreground">Scavenger Hunt</p>
            </div>
          </div>
          <Badge className="bg-amber-100 text-amber-700 border-0">
            {solvedClues.length} / {levelData.clues.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-1" />
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-muted-foreground">Score: {score}/{totalPoints}</p>
        </div>
      </div>

      {/* Clues Progress */}
      <div className="p-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {levelData.clues.map((clue, index) => (
            <div
              key={clue.id}
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                solvedClues.includes(clue.id)
                  ? 'bg-green-600 border-green-600 text-white'
                  : clue.id === currentClueId
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-gray-100 border-gray-300 text-gray-400'
              }`}
            >
              {solvedClues.includes(clue.id) ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <span className="text-sm">{index + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Current Clue */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentClue.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="p-6"
        >
          {/* Clue Card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                {getClueIcon(currentClue.type)}
              </div>
              <div className="flex-1">
                <Badge variant="secondary" className="mb-2">
                  {currentClue.type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Badge>
                <p className="text-lg leading-relaxed">{currentClue.question}</p>
              </div>
            </div>

            {showHint && currentClue.hint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4"
              >
                <div className="flex gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1 text-yellow-900">Hint:</p>
                    <p className="text-sm text-yellow-800">{currentClue.hint}</p>
                    <p className="text-xs text-yellow-700 mt-2">⚠️ Using hints reduces points by 30%</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Clue-Specific Instructions */}
          {currentClue.type === 'link-hunt' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-900">
                🔍 Search the web for the answer to this clue. Once you find it, enter it below.
              </p>
            </div>
          )}

          {currentClue.type === 'platform-search' && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-purple-900">
                🔍 The answer can be found somewhere in this platform. Explore and search!
              </p>
            </div>
          )}

          {currentClue.type === 'code-decrypt' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-red-900">
                🔐 Decrypt the message to reveal the answer.
              </p>
            </div>
          )}

          {/* Answer Input */}
          <div className="space-y-4">
            <div>
              <label className="text-sm mb-2 block">Your Answer:</label>
              <Input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                placeholder="Enter the answer..."
                className="text-lg"
              />
            </div>

            <div className="flex gap-3">
              {levelData.allowHints && !showHint && currentClue.hint && (
                <Button
                  onClick={handleUseHint}
                  variant="outline"
                  className="flex-1"
                  disabled={hintsUsed.includes(currentClue.id)}
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Show Hint
                </Button>
              )}
              <Button 
                onClick={handleSubmitAnswer}
                disabled={!answer.trim()}
                className="flex-1"
              >
                Submit Answer
              </Button>
            </div>
          </div>

          {/* Points Info */}
          <div className="mt-6 text-center">
            <Badge variant="outline" className="text-sm">
              {currentClue.points} points
              {hintsUsed.includes(currentClue.id) && ' (-30% for hint)'}
            </Badge>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Exit Hunt
        </Button>
      </div>
    </div>
  );
}
