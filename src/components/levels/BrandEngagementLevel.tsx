import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Trophy, Heart, Sparkles, Share2, Upload, CheckCircle2 } from 'lucide-react';

interface BrandTask {
  id: string;
  type: 'trivia' | 'slogan' | 'fan-art' | 'logo-quiz' | 'product-match' | 'story-share';
  question: string;
  options?: string[];
  correctAnswer?: any;
  points: number;
  brandAsset?: string;
}

interface BrandEngagementLevelProps {
  levelData: {
    title: string;
    description: string;
    companyName: string;
    companyLogo: string;
    tasks: BrandTask[];
    socialShareBonus?: number;
  };
  onComplete: (score: number, passed: boolean, socialShared?: boolean) => void;
  onExit: () => void;
}

export function BrandEngagementLevel({ levelData, onComplete, onExit }: BrandEngagementLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [socialShared, setSocialShared] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const progress = ((currentTaskIndex + 1) / levelData.tasks.length) * 100;
  const totalPoints = levelData.tasks.reduce((sum, t) => sum + t.points, 0);

  const handleAnswer = (answer: any) => {
    setAnswers({ ...answers, [currentTask.id]: answer });
    
    if (currentTask.correctAnswer !== undefined) {
      const isCorrect = JSON.stringify(answer) === JSON.stringify(currentTask.correctAnswer);
      if (isCorrect) {
        setScore(score + currentTask.points);
      }
    } else {
      // For subjective tasks, award full points
      setScore(score + currentTask.points);
    }

    setTimeout(() => {
      if (currentTaskIndex < levelData.tasks.length - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
      } else {
        handleFinish();
      }
    }, 1500);
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed, socialShared);
  };

  const handleSocialShare = () => {
    setSocialShared(true);
    if (levelData.socialShareBonus) {
      setScore(score + levelData.socialShareBonus);
    }
    // Simulate social share
    alert('Share this on your social media!\n\n"I just completed ' + levelData.title + ' for ' + levelData.companyName + '! 🎉"');
  };

  const renderTask = () => {
    const currentAnswer = answers[currentTask.id];

    switch (currentTask.type) {
      case 'trivia':
      case 'logo-quiz':
      case 'product-match':
        return (
          <div className="space-y-3">
            {currentTask.brandAsset && (
              <div className="mb-4 flex justify-center">
                <img 
                  src={currentTask.brandAsset} 
                  alt="Brand Asset" 
                  className="max-h-48 rounded-lg"
                />
              </div>
            )}
            {currentTask.options?.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: currentAnswer !== undefined ? 1 : 1.02 }}
                whileTap={{ scale: currentAnswer !== undefined ? 1 : 0.98 }}
                onClick={() => handleAnswer(index)}
                disabled={currentAnswer !== undefined}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  currentAnswer === index
                    ? currentTask.correctAnswer === index
                      ? 'bg-green-600 border-green-600 text-white'
                      : 'bg-red-600 border-red-600 text-white'
                    : currentAnswer !== undefined && currentTask.correctAnswer === index
                    ? 'bg-green-50 border-green-600 text-green-700'
                    : 'bg-gray-50 border-gray-200 hover:border-purple-600 hover:bg-purple-50'
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        );

      case 'slogan':
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                💡 Create a memorable slogan for {levelData.companyName}!
              </p>
            </div>
            <Input
              type="text"
              placeholder="Your creative slogan..."
              value={currentAnswer || ''}
              onChange={(e) => setAnswers({ ...answers, [currentTask.id]: e.target.value })}
              className="text-lg"
            />
            <Button 
              onClick={() => handleAnswer(currentAnswer)}
              disabled={!currentAnswer?.trim()}
              className="w-full"
            >
              Submit Slogan
            </Button>
          </div>
        );

      case 'story-share':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                📖 Share your experience with {levelData.companyName}
              </p>
            </div>
            <Textarea
              placeholder="Share your story..."
              value={currentAnswer || ''}
              onChange={(e) => setAnswers({ ...answers, [currentTask.id]: e.target.value })}
              rows={6}
              className="resize-none"
            />
            <p className="text-sm text-muted-foreground">
              {(currentAnswer || '').length} characters
            </p>
            <Button 
              onClick={() => handleAnswer(currentAnswer)}
              disabled={!currentAnswer?.trim() || currentAnswer.length < 50}
              className="w-full"
            >
              Share Story
            </Button>
          </div>
        );

      case 'fan-art':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                🎨 Upload your creative fan art or design!
              </p>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-600 transition-colors">
              <Upload className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <p className="mb-2">Drag and drop your artwork</p>
              <p className="text-sm text-muted-foreground mb-4">or</p>
              <Button variant="outline">Browse Files</Button>
            </div>
            <Button 
              onClick={() => handleAnswer({ uploaded: true })}
              className="w-full"
            >
              Submit Artwork
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    const bonus = socialShared ? levelData.socialShareBonus || 0 : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center p-6">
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
          <h2 className="mb-2">
            {passed ? 'Amazing Brand Ambassador! 🎉' : 'Keep Exploring!'}
          </h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-4">
            {score} / {totalPoints} points
          </p>
          
          {bonus > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-green-900">
                <strong>+{bonus} Bonus Points</strong> for sharing on social media!
              </p>
            </div>
          )}

          {!socialShared && levelData.socialShareBonus && (
            <Button 
              onClick={handleSocialShare}
              variant="outline"
              className="w-full mb-3"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share & Earn {levelData.socialShareBonus} Bonus Points
            </Button>
          )}

          <Button onClick={onExit} className="w-full">
            Continue
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={levelData.companyLogo} 
            alt={levelData.companyName}
            className="w-10 h-10 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">
              Task {currentTaskIndex + 1} of {levelData.tasks.length}
            </p>
          </div>
          <Badge variant="outline" className="gap-1">
            <Heart className="w-3 h-3 fill-current text-red-500" />
            Brand
          </Badge>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Task */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h4>{currentTask.question}</h4>
          </div>
          <Badge variant="secondary" className="mb-4">
            {currentTask.points} points
          </Badge>
        </div>

        {renderTask()}
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Exit
        </Button>
      </div>
    </div>
  );
}
