import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface SubjectiveQuestion {
  id: string;
  question: string;
  type: 'short-answer' | 'essay' | 'opinion';
  wordLimit?: number;
  minWords?: number;
  points: number;
  rubric?: string[];
}

interface SubjectiveLevelProps {
  levelData: {
    title: string;
    description: string;
    questions: SubjectiveQuestion[];
  };
  onComplete: (answers: Record<string, string>) => void;
  onExit: () => void;
}

export function SubjectiveLevel({ levelData, onComplete, onExit }: SubjectiveLevelProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showSubmitted, setShowSubmitted] = useState(false);

  const currentQuestion = levelData.questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion.id] || '';
  const wordCount = currentAnswer.trim().split(/\s+/).filter(Boolean).length;
  const progress = ((currentQuestionIndex + 1) / levelData.questions.length) * 100;

  const isValid = () => {
    if (!currentAnswer.trim()) return false;
    if (currentQuestion.minWords && wordCount < currentQuestion.minWords) return false;
    if (currentQuestion.wordLimit && wordCount > currentQuestion.wordLimit) return false;
    return true;
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
    if (currentQuestionIndex < levelData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setShowSubmitted(true);
    setTimeout(() => {
      onComplete(answers);
    }, 2000);
  };

  const getWordLimitStatus = () => {
    if (currentQuestion.wordLimit) {
      const remaining = currentQuestion.wordLimit - wordCount;
      if (remaining < 0) return { text: `${Math.abs(remaining)} words over limit`, color: 'text-red-600' };
      if (remaining < 10) return { text: `${remaining} words remaining`, color: 'text-orange-600' };
      return { text: `${remaining} words remaining`, color: 'text-muted-foreground' };
    }
    return null;
  };

  const wordLimitStatus = getWordLimitStatus();

  if (showSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="mb-2">Submitted Successfully! ✓</h2>
          <p className="text-muted-foreground mb-6">
            Your answers have been submitted for review. You'll be notified once they're evaluated.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> Subjective answers are typically reviewed within 24-48 hours. Check back for your results!
            </p>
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
            <p className="text-sm text-muted-foreground">
              Question {currentQuestionIndex + 1} of {levelData.questions.length}
            </p>
          </div>
          <Badge variant="outline">{currentQuestion.points} pts</Badge>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Question */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <FileText className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xl mb-2">{currentQuestion.question}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="text-xs">
                  {currentQuestion.type === 'short-answer' ? 'Short Answer' : 
                   currentQuestion.type === 'essay' ? 'Essay' : 'Opinion'}
                </Badge>
                {currentQuestion.minWords && (
                  <Badge variant="outline" className="text-xs">
                    Min: {currentQuestion.minWords} words
                  </Badge>
                )}
                {currentQuestion.wordLimit && (
                  <Badge variant="outline" className="text-xs">
                    Max: {currentQuestion.wordLimit} words
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {currentQuestion.rubric && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm mb-2">Evaluation Criteria:</p>
              <ul className="text-sm text-blue-900 space-y-1">
                {currentQuestion.rubric.map((criterion, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Answer Input */}
          <div className="space-y-3">
            <Textarea
              value={currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Type your answer here..."
              className={`min-h-[200px] resize-none ${
                currentQuestion.type === 'essay' ? 'min-h-[300px]' : ''
              }`}
            />
            
            {/* Word Count */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{wordCount} words</span>
              {wordLimitStatus && (
                <span className={wordLimitStatus.color}>{wordLimitStatus.text}</span>
              )}
            </div>

            {/* Validation Messages */}
            {currentQuestion.minWords && wordCount < currentQuestion.minWords && currentAnswer.trim() && (
              <div className="flex items-start gap-2 text-sm text-orange-600">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Please write at least {currentQuestion.minWords - wordCount} more words</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {currentQuestionIndex > 0 && (
            <Button onClick={handlePrevious} variant="outline" className="flex-1">
              Previous
            </Button>
          )}
          <Button 
            onClick={handleNext} 
            disabled={!isValid()}
            className="flex-1"
          >
            {currentQuestionIndex === levelData.questions.length - 1 ? 'Submit Answers' : 'Next Question'}
          </Button>
        </div>
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Save & Exit
        </Button>
      </div>
    </div>
  );
}
