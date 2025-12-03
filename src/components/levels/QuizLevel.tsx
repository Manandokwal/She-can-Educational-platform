import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Clock, Trophy, AlertCircle } from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'match-following';
  options?: string[];
  correctAnswer: number | boolean | string[];
  points: number;
  explanation?: string;
}

interface QuizLevelProps {
  levelData: {
    title: string;
    description: string;
    questions: QuizQuestion[];
    timeLimit?: number; // in seconds
    passingScore: number;
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function QuizLevel({ levelData, onComplete, onExit }: QuizLevelProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(levelData.timeLimit || 0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const currentQuestion = levelData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / levelData.questions.length) * 100;
  const totalPoints = levelData.questions.reduce((sum, q) => sum + q.points, 0);

  // Timer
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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (answer: any) => {
    if (answered) return;

    setAnswered(true);
    setAnswers({ ...answers, [currentQuestion.id]: answer });

    // Check if correct
    const isCorrect = JSON.stringify(answer) === JSON.stringify(currentQuestion.correctAnswer);
    if (isCorrect) {
      setScore(score + currentQuestion.points);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < levelData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswered(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= levelData.passingScore;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  const renderQuestion = () => {
    const currentAnswer = answers[currentQuestion.id];

    switch (currentQuestion.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, index) => {
              const isSelected = currentAnswer === index;
              const isCorrect = currentQuestion.correctAnswer === index;
              
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: answered ? 1 : 1.02 }}
                  whileTap={{ scale: answered ? 1 : 0.98 }}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    answered && isSelected
                      ? isCorrect
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'bg-red-600 border-red-600 text-white'
                      : answered && isCorrect
                      ? 'bg-green-50 border-green-600 text-green-700'
                      : 'bg-gray-50 border-gray-200 hover:border-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      answered && isSelected
                        ? 'bg-white/20'
                        : answered && isCorrect
                        ? 'bg-green-600 text-white'
                        : 'bg-teal-100 text-teal-600'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        );

      case 'true-false':
        return (
          <div className="grid grid-cols-2 gap-3">
            {[true, false].map((value) => {
              const isSelected = currentAnswer === value;
              const isCorrect = currentQuestion.correctAnswer === value;
              
              return (
                <motion.button
                  key={String(value)}
                  whileHover={{ scale: answered ? 1 : 1.05 }}
                  whileTap={{ scale: answered ? 1 : 0.95 }}
                  onClick={() => handleAnswer(value)}
                  disabled={answered}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    answered && isSelected
                      ? isCorrect
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'bg-red-600 border-red-600 text-white'
                      : answered && isCorrect
                      ? 'bg-green-50 border-green-600 text-green-700'
                      : 'bg-gray-50 border-gray-200 hover:border-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-2xl">{value ? '✓' : '✗'}</span>
                    <span>{value ? 'True' : 'False'}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= levelData.passingScore;

    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center p-6">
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
          <h2 className="mb-2">{passed ? 'Level Passed! 🎉' : 'Not Quite There'}</h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-6">
            {score} / {totalPoints} points
          </p>
          <div className="space-y-3">
            {!passed && (
              <Button onClick={onExit} variant="outline" className="w-full">
                Try Again
              </Button>
            )}
            <Button onClick={onExit} className="w-full">
              {passed ? 'Continue to Next Level' : 'Back to Contest'}
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {levelData.questions.length}</p>
          </div>
          {levelData.timeLimit && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${
              timeRemaining < 60 ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-foreground'
            }`}>
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatTime(timeRemaining)}</span>
            </div>
          )}
        </div>
        <Progress value={progress} className="h-1" />
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-muted-foreground">Score: {score}/{totalPoints}</p>
          <Badge variant="outline">{currentQuestion.points} pts</Badge>
        </div>
      </div>

      {/* Question */}
      <div className="p-6">
        <div className="mb-6">
          <p className="text-xl mb-4">{currentQuestion.question}</p>
          {answered && currentQuestion.explanation && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4"
            >
              <div className="flex gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-900">{currentQuestion.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {renderQuestion()}

        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Button onClick={handleNext} className="w-full" size="lg">
              {currentQuestionIndex === levelData.questions.length - 1 ? 'Finish Level' : 'Next Question'}
            </Button>
          </motion.div>
        )}
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Exit Level
        </Button>
      </div>
    </div>
  );
}
