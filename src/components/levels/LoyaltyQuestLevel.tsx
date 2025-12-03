import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { 
  Crown, 
  Star, 
  Trophy, 
  Upload, 
  CheckCircle2,
  Gift,
  Sparkles,
  TrendingUp
} from 'lucide-react';

interface LoyaltyMilestone {
  id: string;
  title: string;
  description: string;
  type: 'purchase-proof' | 'usage-milestone' | 'review-submit' | 'journey-story' | 'repeat-login';
  requirement: string;
  points: number;
  vipPoints?: number;
  reward?: string;
}

interface LoyaltyQuestLevelProps {
  levelData: {
    title: string;
    description: string;
    companyName: string;
    milestones: LoyaltyMilestone[];
    vipThreshold: number;
    currentVipPoints: number;
  };
  onComplete: (score: number, passed: boolean, vipStatus?: boolean) => void;
  onExit: () => void;
}

export function LoyaltyQuestLevel({ levelData, onComplete, onExit }: LoyaltyQuestLevelProps) {
  const [currentMilestoneIndex, setCurrentMilestoneIndex] = useState(0);
  const [completedMilestones, setCompletedMilestones] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [vipPoints, setVipPoints] = useState(levelData.currentVipPoints);
  const [showResult, setShowResult] = useState(false);

  const currentMilestone = levelData.milestones[currentMilestoneIndex];
  const progress = ((currentMilestoneIndex + 1) / levelData.milestones.length) * 100;
  const totalPoints = levelData.milestones.reduce((sum, m) => sum + m.points, 0);
  const vipProgress = (vipPoints / levelData.vipThreshold) * 100;
  const vipAchieved = vipPoints >= levelData.vipThreshold;

  const handleCompleteMilestone = () => {
    setCompletedMilestones([...completedMilestones, currentMilestone.id]);
    setScore(score + currentMilestone.points);
    
    if (currentMilestone.vipPoints) {
      setVipPoints(vipPoints + currentMilestone.vipPoints);
    }

    setTimeout(() => {
      if (currentMilestoneIndex < levelData.milestones.length - 1) {
        setCurrentMilestoneIndex(currentMilestoneIndex + 1);
      } else {
        handleFinish();
      }
    }, 1500);
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed, vipAchieved);
  };

  const renderMilestone = () => {
    switch (currentMilestone.type) {
      case 'purchase-proof':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                🛍️ Upload proof of your purchase to unlock rewards
              </p>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-600 transition-colors">
              <Upload className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <p className="mb-2">Upload receipt or order confirmation</p>
              <p className="text-sm text-muted-foreground mb-4">
                JPG, PNG or PDF (max 5MB)
              </p>
              <Button onClick={handleCompleteMilestone}>
                Upload Proof
              </Button>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-900">
                💡 Your purchase information is secure and only used for verification
              </p>
            </div>
          </div>
        );

      case 'usage-milestone':
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                📊 Track your {levelData.companyName} usage progress
              </p>
            </div>

            <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm">Usage Progress</span>
                <Badge className="bg-purple-600">85%</Badge>
              </div>
              <Progress value={85} className="h-2 mb-4" />
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-purple-50 rounded-lg p-3">
                  <TrendingUp className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Daily Use</p>
                  <p className="text-sm">47 days</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <Star className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Features</p>
                  <p className="text-sm">12/15</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <Trophy className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Level</p>
                  <p className="text-sm">Gold</p>
                </div>
              </div>
            </div>

            <Button onClick={handleCompleteMilestone} className="w-full">
              Complete Milestone
            </Button>
          </div>
        );

      case 'review-submit':
        return (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-900">
                ⭐ Share your experience and help others
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm mb-2 block">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="w-12 h-12 rounded-full bg-yellow-100 hover:bg-yellow-200 flex items-center justify-center transition-colors"
                    >
                      <Star className="w-6 h-6 text-yellow-600 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm mb-2 block">Your Review</label>
                <textarea
                  className="w-full px-3 py-2 border rounded-lg resize-none"
                  rows={4}
                  placeholder="Share your thoughts..."
                />
              </div>
            </div>

            <Button onClick={handleCompleteMilestone} className="w-full">
              Submit Review
            </Button>
          </div>
        );

      case 'journey-story':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                📖 Share your journey with {levelData.companyName}
              </p>
            </div>

            <div className="space-y-3">
              <Input
                type="text"
                placeholder="Give your story a title..."
                className="text-lg"
              />
              <textarea
                className="w-full px-3 py-2 border rounded-lg resize-none"
                rows={6}
                placeholder="Tell us your story - how has our product impacted your life?"
              />
              <p className="text-xs text-muted-foreground">
                Min 100 characters • Best stories get featured!
              </p>
            </div>

            <Button onClick={handleCompleteMilestone} className="w-full">
              Share My Story
            </Button>
          </div>
        );

      case 'repeat-login':
        return (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-900">
                🔥 Keep your streak going!
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6 text-center">
              <div className="text-6xl mb-2">🔥</div>
              <p className="text-3xl mb-1">14</p>
              <p className="text-sm opacity-90">Day Streak</p>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs ${
                    i < 5 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {i < 5 ? '✓' : '-'}
                </div>
              ))}
            </div>

            <Button onClick={handleCompleteMilestone} className="w-full">
              Log Today's Activity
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
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            vipAchieved ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 
            passed ? 'bg-green-100' : 'bg-orange-100'
          }`}>
            {vipAchieved ? (
              <Crown className="w-10 h-10 text-white" />
            ) : (
              <Trophy className={`w-10 h-10 ${passed ? 'text-green-600' : 'text-orange-600'}`} />
            )}
          </div>

          <h2 className="mb-2">
            {vipAchieved ? 'VIP Status Achieved! 👑' : passed ? 'Loyalty Rewarded! 🎉' : 'Keep Going!'}
          </h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-6">
            {score} / {totalPoints} points
          </p>

          {vipAchieved && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-600 rounded-xl p-6 mb-6">
              <Crown className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-sm mb-2">🎊 Welcome to VIP Status!</p>
              <p className="text-xs text-muted-foreground mb-4">
                You've earned {vipPoints} VIP points
              </p>
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Exclusive early access to new products</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>20% discount on all purchases</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Priority customer support</span>
                </div>
              </div>
            </div>
          )}

          {!vipAchieved && vipPoints > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-900 mb-2">
                VIP Progress: {vipPoints} / {levelData.vipThreshold} points
              </p>
              <Progress value={vipProgress} className="h-2" />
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
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">
              Milestone {currentMilestoneIndex + 1} of {levelData.milestones.length}
            </p>
          </div>
        </div>
        <Progress value={progress} className="h-1 mb-2" />
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">VIP Progress</span>
          <span className="text-orange-600">{vipPoints} / {levelData.vipThreshold}</span>
        </div>
      </div>

      {/* Milestone */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-yellow-600" />
            <h4>{currentMilestone.title}</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {currentMilestone.description}
          </p>
          <div className="flex gap-2">
            <Badge variant="secondary">{currentMilestone.points} points</Badge>
            {currentMilestone.vipPoints && (
              <Badge className="bg-yellow-600">
                +{currentMilestone.vipPoints} VIP
              </Badge>
            )}
            {currentMilestone.reward && (
              <Badge className="bg-green-600">
                <Gift className="w-3 h-3 mr-1" />
                {currentMilestone.reward}
              </Badge>
            )}
          </div>
        </div>

        {renderMilestone()}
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
