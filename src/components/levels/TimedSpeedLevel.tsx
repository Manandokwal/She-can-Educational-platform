import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Zap, Trophy, Clock } from 'lucide-react';

interface SpeedQuestion {
  id: string;
  question: string;
  answer: string;
  points: number;
}

interface TimedSpeedLevelProps {
  levelData: {
    title: string;
    description: string;
    questions: SpeedQuestion[];
    timeLimit: number; // total time in seconds
    mode: 'blitz' | 'rapid-fire';
  };
  onComplete: (score: number, questionsAnswered: number) => void;
  onExit: () => void;
}

export function TimedSpeedLevel({ levelData, onComplete, onExit }: TimedSpeedLevelProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(levelData.timeLimit);
  const [isStarted, setIsStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQuestion = levelData.questions[currentQuestionIndex];

  useEffect(() => {
    if (!isStarted || showResult) return;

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
  }, [isStarted, showResult]);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleSubmitAnswer = () => {
    if (!answer.trim()) return;

    const isCorrect = answer?.trim()?.toLowerCase() === currentQuestion.answer.toLowerCase();
    
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      const bonusPoints = Math.ceil(currentQuestion.points * (1 + streak * 0.1));
      setScore(score + bonusPoints);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setAnswer('');
      
      if (currentQuestionIndex < levelData.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        handleFinish();
      }
    }, 800);
  };

  const handleFinish = () => {
    setShowResult(true);
    onComplete(score, currentQuestionIndex + 1);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !feedback) {
      handleSubmitAnswer();
    }
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-10 h-10 text-yellow-600" />
          </div>
          <h2 className="mb-2">{levelData.title}</h2>
          <p className="text-muted-foreground mb-6">{levelData.description}</p>
          
          <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Questions:</span>
              <Badge>{levelData.questions.length}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Time Limit:</span>
              <Badge variant="outline">{levelData.timeLimit}s</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Mode:</span>
              <Badge variant="secondary">{levelData.mode === 'blitz' ? 'Blitz' : 'Rapid Fire'}</Badge>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-900">
              💡 <strong>Tip:</strong> Build a streak to earn bonus points! Press Enter to submit answers quickly.
            </p>
          </div>

          <Button onClick={handleStart} size="lg" className="w-full">
            Start Speed Round!
          </Button>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-yellow-600" />
          </div>
          <h2 className="mb-2">Speed Round Complete!</h2>
          <p className="text-4xl mb-2">{score}</p>
          <p className="text-muted-foreground mb-6">
            {currentQuestionIndex + 1} / {levelData.questions.length} questions answered
          </p>
          <Button onClick={onExit} className="w-full">
            Continue
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-600 flex flex-col">
      {/* Header */}
      <div className="p-4 bg-white/10 backdrop-blur-sm">
        <div className="flex items-center justify-between text-white mb-2">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span className="text-2xl font-mono">{timeRemaining}s</span>
          </div>
          <div className="flex items-center gap-4">
            {streak > 0 && (
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4" />
                <span>{streak}x</span>
              </div>
            )}
            <Badge className="bg-white text-yellow-600">Score: {score}</Badge>
          </div>
        </div>
        <div className="h-1 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white"
            initial={{ width: '100%' }}
            animate={{ width: `${(timeRemaining / levelData.timeLimit) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="text-center mb-6">
                <Badge variant="outline" className="mb-4">
                  Question {currentQuestionIndex + 1} / {levelData.questions.length}
                </Badge>
                <p className="text-2xl">{currentQuestion.question}</p>
              </div>

              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your answer..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-yellow-600 text-center text-xl"
                autoFocus
                disabled={!!feedback}
              />

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 p-4 rounded-lg text-center ${
                      feedback === 'correct'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {feedback === 'correct' ? (
                      <>
                        <p className="text-xl mb-1">✓ Correct!</p>
                        {streak > 1 && <p className="text-sm">Streak: {streak}x</p>}
                      </>
                    ) : (
                      <>
                        <p className="text-xl mb-1">✗ Wrong</p>
                        <p className="text-sm">Answer: {currentQuestion.answer}</p>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {!feedback && (
                <Button
                  onClick={handleSubmitAnswer}
                  className="w-full mt-4"
                  size="lg"
                  disabled={!answer.trim()}
                >
                  Submit (or press Enter)
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Exit Button */}
      <div className="p-4">
        <Button onClick={onExit} variant="outline" className="w-full bg-white/20 border-white/30 text-white hover:bg-white/30">
          Exit Speed Round
        </Button>
      </div>
    </div>
  );
}
