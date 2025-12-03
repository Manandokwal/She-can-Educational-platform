import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  ShoppingCart, 
  Gift, 
  Play, 
  CheckCircle2, 
  Trophy,
  Tag,
  Percent,
  Sparkles
} from 'lucide-react';

interface ConversionTask {
  id: string;
  type: 'watch-demo' | 'take-quiz' | 'unlock-coupon' | 'trial-access' | 'product-wishlist';
  title: string;
  description: string;
  videoUrl?: string;
  quizQuestions?: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
  }>;
  reward?: {
    type: 'coupon' | 'discount' | 'trial' | 'gift';
    value: string;
    code?: string;
  };
  points: number;
}

interface CustomerConversionLevelProps {
  levelData: {
    title: string;
    description: string;
    companyName: string;
    tasks: ConversionTask[];
    finalOffer?: {
      type: string;
      value: string;
      code: string;
    };
  };
  onComplete: (score: number, passed: boolean, rewardsClaimed?: string[]) => void;
  onExit: () => void;
}

export function CustomerConversionLevel({ levelData, onComplete, onExit }: CustomerConversionLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [watchedVideo, setWatchedVideo] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [rewardsClaimed, setRewardsClaimed] = useState<string[]>([]);
  const [showReward, setShowReward] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const progress = ((currentTaskIndex + 1) / levelData.tasks.length) * 100;
  const totalPoints = levelData.tasks.reduce((sum, t) => sum + t.points, 0);

  const handleCompleteTask = () => {
    setCompletedTasks([...completedTasks, currentTask.id]);
    setScore(score + currentTask.points);

    if (currentTask.reward) {
      setRewardsClaimed([...rewardsClaimed, currentTask.reward.type]);
      setShowReward(true);
      setTimeout(() => setShowReward(false), 3000);
    }

    setTimeout(() => {
      if (currentTaskIndex < levelData.tasks.length - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setWatchedVideo(false);
        setQuizAnswers({});
      } else {
        handleFinish();
      }
    }, currentTask.reward ? 3000 : 500);
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed, rewardsClaimed);
  };

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizAnswers({ ...quizAnswers, [questionIndex]: answerIndex });
  };

  const checkQuizComplete = () => {
    if (!currentTask.quizQuestions) return false;
    return Object.keys(quizAnswers).length === currentTask.quizQuestions.length;
  };

  const renderRewardNotification = () => {
    if (!showReward || !currentTask.reward) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
        className="fixed top-20 left-4 right-4 z-50 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-4 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <Gift className="w-6 h-6" />
          <div className="flex-1">
            <p className="text-sm opacity-90">Reward Unlocked!</p>
            <p>{currentTask.reward.value}</p>
            {currentTask.reward.code && (
              <p className="text-xs opacity-90 font-mono mt-1">
                Code: {currentTask.reward.code}
              </p>
            )}
          </div>
          <CheckCircle2 className="w-6 h-6" />
        </div>
      </motion.div>
    );
  };

  const renderTask = () => {
    switch (currentTask.type) {
      case 'watch-demo':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                🎥 Watch this product demo to learn about {levelData.companyName}'s features
              </p>
            </div>

            <div className="bg-gray-900 rounded-xl overflow-hidden aspect-video">
              <div className="w-full h-full flex items-center justify-center">
                {!watchedVideo ? (
                  <Button
                    onClick={() => {
                      setWatchedVideo(true);
                      setTimeout(handleCompleteTask, 2000);
                    }}
                    size="lg"
                    className="rounded-full w-16 h-16"
                  >
                    <Play className="w-6 h-6" />
                  </Button>
                ) : (
                  <div className="text-white text-center">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-2" />
                    <p>Video watched! ✓</p>
                  </div>
                )}
              </div>
            </div>

            {watchedVideo && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                <p className="text-sm text-green-900">
                  ✓ Great! You've learned about our key features.
                </p>
              </motion.div>
            )}
          </div>
        );

      case 'take-quiz':
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                📝 Test your knowledge about {levelData.companyName}
              </p>
            </div>

            {currentTask.quizQuestions?.map((q, qIndex) => (
              <div key={qIndex} className="space-y-2">
                <p className="text-sm mb-2">{q.question}</p>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => {
                    const isSelected = quizAnswers[qIndex] === oIndex;
                    return (
                      <button
                        key={oIndex}
                        onClick={() => handleQuizAnswer(qIndex, oIndex)}
                        className={`w-full p-3 rounded-lg border-2 text-left text-sm transition-all ${
                          isSelected
                            ? 'bg-purple-600 border-purple-600 text-white'
                            : 'bg-gray-50 border-gray-200 hover:border-purple-600'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <Button
              onClick={handleCompleteTask}
              disabled={!checkQuizComplete()}
              className="w-full"
            >
              Submit Quiz
            </Button>
          </div>
        );

      case 'unlock-coupon':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-6 text-center">
              <Tag className="w-12 h-12 text-orange-600 mx-auto mb-3" />
              <h4 className="mb-2">Unlock Your Exclusive Coupon</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Complete this task to get {currentTask.reward?.value}
              </p>
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="text-2xl mb-1">{currentTask.reward?.value}</p>
                <p className="text-xs text-muted-foreground">
                  Valid for 30 days
                </p>
              </div>
              <Button onClick={handleCompleteTask} size="lg" className="w-full">
                <Gift className="w-4 h-4 mr-2" />
                Unlock Coupon
              </Button>
            </div>
          </div>
        );

      case 'trial-access':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 text-center">
              <Sparkles className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="mb-2">Get Free Trial Access</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Try {levelData.companyName} Premium features for free
              </p>
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="text-2xl mb-1">{currentTask.reward?.value}</p>
                <p className="text-xs text-muted-foreground">
                  No credit card required
                </p>
              </div>
              <Button onClick={handleCompleteTask} size="lg" className="w-full">
                Activate Free Trial
              </Button>
            </div>
          </div>
        );

      case 'product-wishlist':
        return (
          <div className="space-y-4">
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
              <p className="text-sm text-pink-900">
                💝 Create a wishlist of products you're interested in
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="bg-white border-2 border-gray-200 rounded-lg p-3 text-center hover:border-pink-600 transition-colors cursor-pointer">
                  <ShoppingCart className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs">Product {item}</p>
                </div>
              ))}
            </div>

            <Button onClick={handleCompleteTask} className="w-full">
              Complete Wishlist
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

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center p-6">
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
            {passed ? 'Welcome to the Family! 🎉' : 'Almost There!'}
          </h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-6">
            {score} / {totalPoints} points
          </p>

          {rewardsClaimed.length > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-sm mb-3">🎁 Rewards Claimed:</p>
              <div className="space-y-2">
                {rewardsClaimed.map((reward, index) => (
                  <div key={index} className="flex items-center justify-between bg-white rounded-lg p-2">
                    <span className="text-sm capitalize">{reward}</span>
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {levelData.finalOffer && (
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-600 rounded-xl p-6 mb-6">
              <Percent className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-sm mb-2">🎉 Special Offer Just for You!</p>
              <p className="text-xl mb-1">{levelData.finalOffer.value}</p>
              <p className="text-xs text-muted-foreground mb-3">
                Code: <span className="font-mono bg-white px-2 py-1 rounded">{levelData.finalOffer.code}</span>
              </p>
              <Button size="sm" className="w-full">
                Shop Now
              </Button>
            </div>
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
      {renderRewardNotification()}

      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">
              Step {currentTaskIndex + 1} of {levelData.tasks.length}
            </p>
          </div>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Task */}
      <div className="p-6">
        <div className="mb-6">
          <h4 className="mb-2">{currentTask.title}</h4>
          <p className="text-sm text-muted-foreground mb-4">
            {currentTask.description}
          </p>
          <div className="flex gap-2">
            <Badge variant="secondary">{currentTask.points} points</Badge>
            {currentTask.reward && (
              <Badge className="bg-green-600">
                <Gift className="w-3 h-3 mr-1" />
                Reward
              </Badge>
            )}
          </div>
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
