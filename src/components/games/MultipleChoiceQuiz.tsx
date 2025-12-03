import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { RotateCcw, Trophy } from 'lucide-react';

interface MultipleChoiceQuizProps {
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    category: string;
    explanation?: string;
  }>;
  onComplete?: () => void;
}

export function MultipleChoiceQuiz({ questions, onComplete }: MultipleChoiceQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  const handleAnswer = (optionIndex: number) => {
    if (answered) return;
    
    setSelectedOption(optionIndex);
    setAnswered(true);
    
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedOption(null);
    setShowResult(false);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-teal-500 to-blue-600 text-white">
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
              className="bg-white text-teal-600 hover:bg-white/90"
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
    <div className="h-full flex flex-col p-6 bg-gradient-to-br from-teal-500 to-blue-600">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white">Multiple Choice</h3>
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
      <div className="flex-1 flex items-center justify-center mb-6 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
          <p className="text-center text-xl mb-6">{currentQuestion.question}</p>
          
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

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: answered ? 1 : 1.02 }}
                whileTap={{ scale: answered ? 1 : 0.98 }}
                onClick={() => handleAnswer(index)}
                disabled={answered}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  answered && selectedOption === index
                    ? isCorrect
                      ? 'bg-green-600 border-green-600 text-white'
                      : 'bg-red-600 border-red-600 text-white'
                    : answered && index === currentQuestion.correctAnswer
                    ? 'bg-green-50 border-green-600 text-green-700'
                    : 'bg-gray-50 border-gray-200 hover:border-teal-600 hover:bg-teal-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    answered && selectedOption === index
                      ? isCorrect
                        ? 'bg-white/20'
                        : 'bg-white/20'
                      : answered && index === currentQuestion.correctAnswer
                      ? 'bg-green-600 text-white'
                      : 'bg-teal-100 text-teal-600'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                </div>
              </motion.button>
            ))}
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
            className="w-full bg-white text-teal-600 hover:bg-white/90"
          >
            {currentIndex === questions.length - 1 ? 'See Results' : 'Next Question'}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
