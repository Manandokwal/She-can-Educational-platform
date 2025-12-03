import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { 
  ArrowLeft, Shield, Star, Trophy, Crown, Award, Lock,
  Check, AlertCircle, Wallet, CreditCard, TrendingUp, Users
} from 'lucide-react';
import { Separator } from './ui/separator';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from './ui/dialog';
import { Label } from './ui/label';
import { Progress } from './ui/progress';

interface BadgeDetailsPageProps {
  badgeId: string;
  onBack: () => void;
}

export function BadgeDetailsPage({ badgeId, onBack }: BadgeDetailsPageProps) {
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const [useWallet, setUseWallet] = useState(true);

  // Mock badge data
  const badge = {
    id: badgeId,
    name: 'Champion Badge',
    category: 'Achievement',
    rarity: 'Legendary',
    imageIcon: Shield,
    description: 'Awarded to the top performers who demonstrate exceptional skill and dedication. This prestigious badge showcases your elite status in the community.',
    isPurchasable: true,
    price: 500,
    isEarnable: true,
    earnConditions: [
      'Win 5 contests in a row',
      'Achieve a total score of 10,000 points',
      'Maintain a 90% accuracy rate',
    ],
    userOwns: badgeId === 'badge-1', // Mock: user owns this badge
    userAcquireDate: '2025-10-01',
    userAcquireMethod: 'purchased', // or 'earned'
    benefits: [
      'Priority access to new contests',
      'Exclusive badge display on profile',
      '10% bonus points on all contests',
      'Access to VIP leaderboards',
      'Special rewards and perks',
    ],
    stats: {
      totalOwners: 1250,
      earnedByUser: 850,
      purchasedByUser: 400,
    },
    userProgress: {
      hasEarned: false,
      hasPurchased: false,
      progressPercentage: 65,
      currentStreak: 3,
      totalScore: 6500,
      accuracyRate: 88,
    },
    similarBadges: [
      { id: 'badge-2', name: 'Elite Player', rarity: 'Epic' },
      { id: 'badge-3', name: 'Master Winner', rarity: 'Rare' },
    ],
  };

  // Mock wallet balance
  const walletBalance = 850;

  const handlePurchase = () => {
    setShowPurchaseDialog(true);
  };

  const handleConfirmPurchase = () => {
    console.log('Purchase confirmed', {
      badge: badge.id,
      useWallet,
      price: badge.price,
    });
    setShowPurchaseDialog(false);
  };

  const canAffordWithWallet = useWallet && walletBalance >= badge.price;

  const getRarityColor = (rarity: string) => {
    const colors: Record<string, string> = {
      Common: 'bg-gray-100 text-gray-700 border-gray-300',
      Rare: 'bg-blue-100 text-blue-700 border-blue-300',
      Epic: 'bg-purple-100 text-purple-700 border-purple-300',
      Legendary: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    };
    return colors[rarity] || colors.Common;
  };

  const getRarityGradient = (rarity: string) => {
    const gradients: Record<string, string> = {
      Common: 'from-gray-400 to-gray-600',
      Rare: 'from-blue-400 to-blue-600',
      Epic: 'from-purple-400 to-purple-600',
      Legendary: 'from-yellow-400 to-yellow-600',
    };
    return gradients[rarity] || gradients.Common;
  };

  const IconComponent = badge.imageIcon;

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h3>Badge Details</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* User Owns This Badge Banner */}
        {badge.userOwns && (
          <div className="bg-green-50 border-2 border-green-200 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-green-900">You own this badge!</p>
                <p className="text-sm text-green-700">
                  {badge.userAcquireMethod === 'purchased' 
                    ? `Purchased on ${new Date(badge.userAcquireDate).toLocaleDateString()}`
                    : `Earned on ${new Date(badge.userAcquireDate).toLocaleDateString()}`
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Badge Display */}
        <div className="relative">
          <div className={`aspect-square max-w-xs mx-auto bg-gradient-to-br ${getRarityGradient(badge.rarity)} rounded-3xl shadow-2xl p-8 flex items-center justify-center`}>
            <div className="w-full h-full bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <IconComponent className="w-32 h-32 text-white drop-shadow-2xl" />
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
            <Badge className={`${getRarityColor(badge.rarity)} border-2 px-4 py-1`}>
              {badge.rarity}
            </Badge>
          </div>
        </div>

        {/* Badge Info */}
        <div className="text-center pt-4">
          <h2 className="mb-2">{badge.name}</h2>
          <Badge variant="secondary">{badge.category}</Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 text-center">
            <Users className="w-5 h-5 text-teal-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Total Owners</p>
            <p>{badge.stats.totalOwners}</p>
          </Card>
          <Card className="p-3 text-center">
            <Trophy className="w-5 h-5 text-orange-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Earned</p>
            <p>{badge.stats.earnedByUser}</p>
          </Card>
          <Card className="p-3 text-center">
            <Star className="w-5 h-5 text-yellow-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Purchased</p>
            <p>{badge.stats.purchasedByUser}</p>
          </Card>
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="mb-2">About This Badge</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {badge.description}
          </p>
        </div>

        <Separator />

        {/* User Progress (if badge is earnable) */}
        {badge.isEarnable && !badge.userProgress.hasEarned && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3>Your Progress</h3>
              <Badge className="bg-blue-100 text-blue-700">
                {badge.userProgress.progressPercentage}%
              </Badge>
            </div>
            
            <Progress value={badge.userProgress.progressPercentage} className="mb-4" />

            <div className="space-y-3">
              <Card className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-muted-foreground">Win Streak</p>
                  <p className="text-sm">
                    {badge.userProgress.currentStreak} / 5 wins
                  </p>
                </div>
                <Progress value={(badge.userProgress.currentStreak / 5) * 100} className="h-2" />
              </Card>

              <Card className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-muted-foreground">Total Score</p>
                  <p className="text-sm">
                    {badge.userProgress.totalScore} / 10,000 pts
                  </p>
                </div>
                <Progress value={(badge.userProgress.totalScore / 10000) * 100} className="h-2" />
              </Card>

              <Card className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-muted-foreground">Accuracy Rate</p>
                  <p className="text-sm">
                    {badge.userProgress.accuracyRate}% / 90%
                  </p>
                </div>
                <Progress value={(badge.userProgress.accuracyRate / 90) * 100} className="h-2" />
              </Card>
            </div>
          </div>
        )}

        {badge.userProgress.hasEarned && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p>Badge Earned!</p>
                <p className="text-sm text-muted-foreground">
                  You've successfully earned this badge
                </p>
              </div>
            </div>
          </Card>
        )}

        {badge.userProgress.hasPurchased && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p>Badge Owned!</p>
                <p className="text-sm text-muted-foreground">
                  You own this badge
                </p>
              </div>
            </div>
          </Card>
        )}

        <Separator />

        {/* How to Earn */}
        {badge.isEarnable && (
          <>
            <div>
              <h3 className="mb-3">How to Earn</h3>
              <div className="space-y-2">
                {badge.earnConditions.map((condition, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-6 h-6 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                      {index + 1}
                    </div>
                    <p className="text-sm flex-1">{condition}</p>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Benefits */}
        <div>
          <h3 className="mb-3">Badge Benefits</h3>
          <div className="space-y-2">
            {badge.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-3 bg-gradient-to-r from-orange-50 to-teal-50 rounded-lg"
              >
                <Star className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm flex-1">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price Info (if purchasable) */}
        {badge.isPurchasable && !badge.userProgress.hasPurchased && (
          <>
            <Separator />
            <Card className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Badge Price</p>
                  <h3 className="text-orange-600">₹{badge.price}</h3>
                </div>
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Skip the grind and unlock this badge instantly!
              </p>
            </Card>

            {/* Wallet Balance Info */}
            <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Your Wallet Balance</p>
                  <p className="text-orange-600">₹{walletBalance}</p>
                </div>
                {walletBalance >= badge.price && (
                  <Badge className="bg-green-100 text-green-700">
                    <Check className="w-3 h-3 mr-1" />
                    Sufficient
                  </Badge>
                )}
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        {badge.userOwns || badge.userProgress.hasEarned || badge.userProgress.hasPurchased ? (
          <div className="text-center">
            <Button className="w-full" disabled>
              <Check className="w-4 h-4 mr-2" />
              Badge Owned
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              This badge is displayed on your profile
            </p>
          </div>
        ) : badge.isPurchasable ? (
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Earn It
            </Button>
            <Button
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handlePurchase}
            >
              <Crown className="w-4 h-4 mr-2" />
              Buy Now
            </Button>
          </div>
        ) : (
          <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
            <Trophy className="w-4 h-4 mr-2" />
            Start Earning
          </Button>
        )}
      </div>

      {/* Purchase Dialog */}
      <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Purchase Badge</DialogTitle>
            <DialogDescription>
              Unlock this badge instantly
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Badge Preview */}
            <div className="p-4 bg-gray-50 rounded-lg text-center">
              <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center">
                <IconComponent className="w-12 h-12 text-white" />
              </div>
              <p className="mb-1">{badge.name}</p>
              <Badge className={getRarityColor(badge.rarity)}>
                {badge.rarity}
              </Badge>
            </div>

            {/* Price */}
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm">Badge Price</span>
                <span className="text-orange-600">₹{badge.price}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <Label className="mb-3 block">Payment Method</Label>
              <div className="space-y-2">
                <button
                  onClick={() => setUseWallet(true)}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    useWallet
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-border bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-teal-600" />
                    <div className="flex-1 text-left">
                      <p className="text-sm">Wallet Balance</p>
                      <p className="text-xs text-muted-foreground">
                        Available: ₹{walletBalance}
                      </p>
                    </div>
                    {useWallet && <Check className="w-5 h-5 text-teal-600" />}
                  </div>
                </button>

                <button
                  onClick={() => setUseWallet(false)}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    !useWallet
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-border bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-orange-600" />
                    <div className="flex-1 text-left">
                      <p className="text-sm">Card / UPI / Net Banking</p>
                      <p className="text-xs text-muted-foreground">
                        Pay with other methods
                      </p>
                    </div>
                    {!useWallet && <Check className="w-5 h-5 text-orange-600" />}
                  </div>
                </button>
              </div>
            </div>

            {useWallet && !canAffordWithWallet && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-600">
                  Insufficient wallet balance. Please add ₹{badge.price - walletBalance} or use another payment method.
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex-col sm:flex-col gap-2">
            <Button
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handleConfirmPurchase}
              disabled={useWallet && !canAffordWithWallet}
            >
              Confirm Purchase - ₹{badge.price}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowPurchaseDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
