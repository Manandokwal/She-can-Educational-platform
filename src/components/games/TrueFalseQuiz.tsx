import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Check, X, RotateCcw, Trophy } from 'lucide-react';

interface TrueFalseQuizProps {
  questions: Array<{
    question: string;
    answer: boolean;
    category: string;
    explanation?: string;
  }>;
  onComplete?: () => void;
}

export function TrueFalseQuiz({ questions, onComplete }: TrueFalseQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isCorrect = selectedAnswer === currentQuestion.answer;

  const handleAnswer = (answer: boolean) => {
    if (answered) return;
    
    setSelectedAnswer(answer);
    setAnswered(true);
    
    if (answer === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-500 to-red-600 text-white">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10" />
          </div>
          <h2 className="mb-2">Quiz Complete!</h2>
          <p className="text-4xl mb-4">
            {score}/{questions.length}
          </p>
          <p className="text-xl mb-2">{percentage.toFixed(0)}% Correct</p>
          <p className="text-white/80 mb-8">
            {percentage >= 80 ? '🎉 Excellent!' : percentage >= 60 ? '👍 Good job!' : '💪 Keep practicing!'}
          </p>
          <div className="flex gap-3">
            <Button
              onClick={handleReset}
              className="bg-white text-orange-600 hover:bg-white/90"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
            {onComplete && (
              <Button
                onClick={onComplete}
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                Finish
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-6 bg-gradient-to-br from-orange-500 to-red-600">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white">True or False?</h3>
          <Badge className="bg-white/20 text-white border-0">
            {currentQuestion.category}
          </Badge>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-white/80 text-sm">
            Question {currentIndex + 1} of {questions.length}
          </p>
          <p className="text-white text-sm">
            Score: {score}/{currentIndex + (answered ? 1 : 0)}
          </p>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <p className="text-center text-2xl mb-8">{currentQuestion.question}</p>
          
          {answered && currentQuestion.explanation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg mb-4 ${
                isCorrect ? 'bg-green-50' : 'bg-red-50'
              }`}
            >
              <p className="text-sm text-muted-foreground">
                {currentQuestion.explanation}
              </p>
            </motion.div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: answered ? 1 : 1.05 }}
              whileTap={{ scale: answered ? 1 : 0.95 }}
              onClick={() => handleAnswer(true)}
              disabled={answered}
              className={`p-6 rounded-xl border-2 transition-all ${
                answered && selectedAnswer === true
                  ? isCorrect
                    ? 'bg-green-600 border-green-600 text-white'
                    : 'bg-red-600 border-red-600 text-white'
                  : answered && currentQuestion.answer === true
                  ? 'bg-green-50 border-green-600 text-green-700'
                  : 'bg-gray-50 border-gray-200 hover:border-teal-600 hover:bg-teal-50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <Check className="w-8 h-8" />
                <span>True</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: answered ? 1 : 1.05 }}
              whileTap={{ scale: answered ? 1 : 0.95 }}
              onClick={() => handleAnswer(false)}
              disabled={answered}
              className={`p-6 rounded-xl border-2 transition-all ${
                answered && selectedAnswer === false
                  ? isCorrect
                    ? 'bg-green-600 border-green-600 text-white'
                    : 'bg-red-600 border-red-600 text-white'
                  : answered && currentQuestion.answer === false
                  ? 'bg-green-50 border-green-600 text-green-700'
                  : 'bg-gray-50 border-gray-200 hover:border-orange-600 hover:bg-orange-50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <X className="w-8 h-8" />
                <span>False</span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Controls */}
      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={handleNext}
            className="w-full bg-white text-orange-600 hover:bg-white/90"
          >
            {currentIndex === questions.length - 1 ? 'See Results' : 'Next Question'}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
