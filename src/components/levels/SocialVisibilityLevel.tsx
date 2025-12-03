import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { 
  Share2, 
  Instagram, 
  Twitter, 
  Facebook,
  MessageCircle,
  Users,
  Trophy,
  CheckCircle2,
  Copy,
  Camera,
  Hash
} from 'lucide-react';

interface SocialTask {
  id: string;
  type: 'hashtag-post' | 'story-share' | 'friend-tag' | 'referral' | 'photo-upload' | 'review-share';
  title: string;
  description: string;
  platform?: 'instagram' | 'twitter' | 'facebook' | 'tiktok' | 'any';
  hashtags?: string[];
  minTags?: number;
  minReferrals?: number;
  points: number;
}

interface SocialVisibilityLevelProps {
  levelData: {
    title: string;
    description: string;
    companyName: string;
    companyHandle: string;
    tasks: SocialTask[];
    viralBonus?: number;
  };
  onComplete: (score: number, passed: boolean, viralReached?: boolean) => void;
  onExit: () => void;
}

export function SocialVisibilityLevel({ levelData, onComplete, onExit }: SocialVisibilityLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [taggedFriends, setTaggedFriends] = useState<string[]>([]);
  const [referrals, setReferrals] = useState<string[]>([]);
  const [viralReached, setViralReached] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const progress = ((currentTaskIndex + 1) / levelData.tasks.length) * 100;
  const totalPoints = levelData.tasks.reduce((sum, t) => sum + t.points, 0);

  const getPlatformIcon = (platform?: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      default:
        return <Share2 className="w-5 h-5" />;
    }
  };

  const handleCompleteTask = () => {
    setCompletedTasks([...completedTasks, currentTask.id]);
    setScore(score + currentTask.points);

    // Check for viral bonus
    if (referrals.length >= 10 && !viralReached) {
      setViralReached(true);
      setScore(score + currentTask.points + (levelData.viralBonus || 0));
    }

    if (currentTaskIndex < levelData.tasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed, viralReached);
  };

  const copyHashtags = () => {
    if (currentTask.hashtags) {
      navigator.clipboard.writeText(currentTask.hashtags.join(' '));
      alert('Hashtags copied to clipboard!');
    }
  };

  const simulateShare = (platform: string) => {
    alert(`Opening ${platform}...\n\nShare your ${levelData.companyName} experience and tag @${levelData.companyHandle}!`);
    setTimeout(() => {
      handleCompleteTask();
    }, 1000);
  };

  const addFriend = (friendName: string) => {
    if (friendName.trim() && !taggedFriends.includes(friendName)) {
      setTaggedFriends([...taggedFriends, friendName]);
    }
  };

  const addReferral = (referralCode: string) => {
    if (referralCode.trim() && !referrals.includes(referralCode)) {
      setReferrals([...referrals, referralCode]);
    }
  };

  const renderTask = () => {
    switch (currentTask.type) {
      case 'hashtag-post':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Hash className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm text-purple-900 mb-2">
                    Post on {currentTask.platform || 'social media'} using these hashtags:
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {currentTask.hashtags?.map((tag, index) => (
                      <Badge key={index} className="bg-purple-600">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    onClick={copyHashtags}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <Copy className="w-3 h-3 mr-2" />
                    Copy Hashtags
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={() => simulateShare('Instagram')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </Button>
              <Button 
                onClick={() => simulateShare('Twitter')}
                className="bg-blue-500 hover:bg-blue-600"
              >
                <Twitter className="w-4 h-4 mr-2" />
                Twitter
              </Button>
              <Button 
                onClick={() => simulateShare('Facebook')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Facebook className="w-4 h-4 mr-2" />
                Facebook
              </Button>
              <Button 
                onClick={() => simulateShare('TikTok')}
                className="bg-black hover:bg-gray-800"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                TikTok
              </Button>
            </div>
          </div>
        );

      case 'story-share':
        return (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-900">
                📱 Share your favorite {levelData.companyName} feature on your story!
              </p>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-600 transition-colors">
              <Camera className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <p className="mb-4">Take a photo or video</p>
              <Button onClick={() => simulateShare('Instagram Story')}>
                Open Camera
              </Button>
            </div>
          </div>
        );

      case 'friend-tag':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900 mb-2">
                👥 Tag {currentTask.minTags || 3} friends to unlock the next level
              </p>
              <p className="text-xs text-blue-700">
                Tagged: {taggedFriends.length} / {currentTask.minTags || 3}
              </p>
            </div>

            <div className="space-y-2">
              {taggedFriends.map((friend, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="flex-1">@{friend}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Friend's username..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addFriend((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
              />
              <Button
                onClick={(e) => {
                  const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                  addFriend(input.value);
                  input.value = '';
                }}
              >
                <Users className="w-4 h-4" />
              </Button>
            </div>

            <Button
              onClick={handleCompleteTask}
              disabled={taggedFriends.length < (currentTask.minTags || 3)}
              className="w-full"
            >
              Continue ({taggedFriends.length} / {currentTask.minTags || 3} tagged)
            </Button>
          </div>
        );

      case 'referral':
        return (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-900 mb-2">
                🎁 Invite {currentTask.minReferrals || 3} friends to join the contest
              </p>
              <p className="text-xs text-green-700">
                Referrals: {referrals.length} / {currentTask.minReferrals || 3}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground mb-3">Your Referral Link:</p>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={`${levelData.companyHandle}.com/ref/${Math.random().toString(36).substr(2, 8)}`}
                  readOnly
                  className="text-sm"
                />
                <Button size="sm" variant="outline">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {referrals.map((ref, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="flex-1 text-sm">Friend joined via referral</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => {
                addReferral(`ref-${Date.now()}`);
                if (referrals.length + 1 >= (currentTask.minReferrals || 3)) {
                  setTimeout(handleCompleteTask, 500);
                }
              }}
              className="w-full"
            >
              Simulate Friend Joining ({referrals.length} / {currentTask.minReferrals || 3})
            </Button>
          </div>
        );

      case 'photo-upload':
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                📸 Upload a photo using {levelData.companyName} product
              </p>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-600 transition-colors">
              <Camera className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <p className="mb-4">Upload your creative photo</p>
              <Button onClick={handleCompleteTask}>
                Upload Photo
              </Button>
            </div>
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
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-6">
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
            {viralReached ? 'Viral Success! 🔥' : passed ? 'Social Star! 🌟' : 'Keep Sharing!'}
          </h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-4">
            {score} / {totalPoints} points
          </p>

          {viralReached && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-orange-900">
                <strong>🎉 Viral Bonus!</strong> You've reached viral status with {referrals.length}+ referrals!
              </p>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-900">
              Thank you for spreading the word about {levelData.companyName}!
            </p>
          </div>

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
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Share2 className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">
              Task {currentTaskIndex + 1} of {levelData.tasks.length}
            </p>
          </div>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Task */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            {getPlatformIcon(currentTask.platform)}
            <h4>{currentTask.title}</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {currentTask.description}
          </p>
          <Badge variant="secondary">{currentTask.points} points</Badge>
        </div>

        {renderTask()}

        {referrals.length >= 5 && !viralReached && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-orange-200 rounded-lg p-4"
          >
            <p className="text-sm text-orange-900">
              🔥 Keep going! Reach {levelData.viralBonus ? '10 referrals' : 'more friends'} for a viral bonus!
            </p>
          </motion.div>
        )}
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
