import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  X, 
  Play, 
  Gift, 
  Trophy, 
  Star, 
  Clock,
  Users,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export interface Advertisement {
  id: string;
  type: 'contest' | 'module' | 'product' | 'brand' | 'reward';
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  company?: {
    name: string;
    logo: string;
  };
  cta: {
    text: string;
    action: 'play' | 'learn' | 'shop' | 'claim' | 'external';
    url?: string;
  };
  highlights?: string[];
  reward?: {
    type: string;
    value: string;
  };
  stats?: {
    participants?: number;
    timeLeft?: string;
    prize?: string;
  };
  gradient?: string;
  skippable?: boolean;
  countdown?: number;
}

interface ContestAdvertisementProps {
  ad: Advertisement;
  onClose: () => void;
  onAction?: () => void;
  autoPlayDelay?: number;
}

export function ContestAdvertisement({ 
  ad, 
  onClose, 
  onAction,
  autoPlayDelay = 5 
}: ContestAdvertisementProps) {
  const [countdown, setCountdown] = useState(ad.skippable ? autoPlayDelay : 0);
  const [canSkip, setCanSkip] = useState(!ad.skippable);

  useState(() => {
    if (ad.skippable && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setCanSkip(true);
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  });

  const handleAction = () => {
    if (ad.cta.action === 'external' && ad.cta.url) {
      window.open(ad.cta.url, '_blank');
    } else {
      onAction?.();
    }
    onClose();
  };

  const getGradient = () => {
    if (ad.gradient) return ad.gradient;
    
    switch (ad.type) {
      case 'contest':
        return 'from-orange-500 to-red-600';
      case 'module':
        return 'from-blue-500 to-purple-600';
      case 'product':
        return 'from-green-500 to-emerald-600';
      case 'brand':
        return 'from-purple-500 to-pink-600';
      case 'reward':
        return 'from-yellow-400 to-orange-500';
      default:
        return 'from-teal-500 to-blue-600';
    }
  };

  const getIcon = () => {
    switch (ad.type) {
      case 'contest':
        return Trophy;
      case 'module':
        return Play;
      case 'product':
        return Sparkles;
      case 'brand':
        return Star;
      case 'reward':
        return Gift;
      default:
        return Trophy;
    }
  };

  const Icon = getIcon();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget && canSkip) {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', damping: 25 }}
          className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          {canSkip && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          )}

          {/* Skip Countdown */}
          {!canSkip && countdown > 0 && (
            <div className="absolute top-4 right-4 z-10 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              Skip in {countdown}s
            </div>
          )}

          {/* Header Image */}
          <div className={`relative h-48 bg-gradient-to-br ${getGradient()}`}>
            <img
              src={ad.imageUrl}
              alt={ad.title}
              className="w-full h-full object-cover mix-blend-overlay opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Company Logo */}
            {ad.company && (
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
                <img 
                  src={ad.company.logo} 
                  alt={ad.company.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-xs">{ad.company.name}</span>
              </div>
            )}

            {/* Type Badge */}
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-white/90 text-foreground backdrop-blur-sm border-0 gap-1">
                <Icon className="w-3 h-3" />
                {ad.type}
              </Badge>
            </div>

            {/* Reward Badge */}
            {ad.reward && (
              <div className="absolute bottom-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs flex items-center gap-1">
                <Gift className="w-3 h-3" />
                {ad.reward.value}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-1">{ad.subtitle}</p>
              <h2 className="mb-2">{ad.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {ad.description}
              </p>
            </div>

            {/* Stats */}
            {ad.stats && (
              <div className="grid grid-cols-3 gap-3 mb-4">
                {ad.stats.participants && (
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <Users className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">Participants</p>
                    <p className="text-sm">{ad.stats.participants.toLocaleString()}</p>
                  </div>
                )}
                {ad.stats.timeLeft && (
                  <div className="bg-orange-50 rounded-lg p-3 text-center">
                    <Clock className="w-4 h-4 text-orange-600 mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">Time Left</p>
                    <p className="text-sm">{ad.stats.timeLeft}</p>
                  </div>
                )}
                {ad.stats.prize && (
                  <div className="bg-yellow-50 rounded-lg p-3 text-center">
                    <Trophy className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">Prize Pool</p>
                    <p className="text-sm">{ad.stats.prize}</p>
                  </div>
                )}
              </div>
            )}

            {/* Highlights */}
            {ad.highlights && ad.highlights.length > 0 && (
              <div className="mb-4">
                <div className="space-y-2">
                  {ad.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="space-y-2">
              <Button 
                onClick={handleAction}
                size="lg"
                className="w-full"
              >
                {ad.cta.text}
                {ad.cta.action === 'external' ? (
                  <ExternalLink className="w-4 h-4 ml-2" />
                ) : (
                  <ChevronRight className="w-4 h-4 ml-2" />
                )}
              </Button>
              
              {canSkip && (
                <Button 
                  onClick={onClose}
                  variant="outline"
                  className="w-full"
                >
                  Maybe Later
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Pre-configured advertisement templates
export const advertisementTemplates = {
  contestPromo: (contestName: string, company: string): Advertisement => ({
    id: `contest-${Date.now()}`,
    type: 'contest',
    title: contestName,
    subtitle: `Sponsored by ${company}`,
    description: 'Join thousands of players competing for amazing prizes. Test your skills and climb the leaderboard!',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=400&fit=crop',
    company: {
      name: company,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    cta: {
      text: 'Play Now',
      action: 'play',
    },
    stats: {
      participants: 12500,
      timeLeft: '2 days',
      prize: '$1,000',
    },
    highlights: [
      'Win exclusive prizes and rewards',
      'Compete with players worldwide',
      'Unlock special achievements',
    ],
    skippable: true,
  }),

  modulePromo: (moduleName: string, company: string): Advertisement => ({
    id: `module-${Date.now()}`,
    type: 'module',
    title: moduleName,
    subtitle: `Educational Content by ${company}`,
    description: 'Learn new skills through interactive lessons and hands-on challenges. Start your learning journey today!',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop',
    company: {
      name: company,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    cta: {
      text: 'Start Learning',
      action: 'learn',
    },
    highlights: [
      'Interactive video lessons',
      'Practice quizzes and games',
      'Certificate upon completion',
    ],
    gradient: 'from-blue-500 to-purple-600',
    skippable: true,
  }),

  brandPromo: (company: string): Advertisement => ({
    id: `brand-${Date.now()}`,
    type: 'brand',
    title: `Discover ${company}`,
    subtitle: 'Brand Spotlight',
    description: 'Join our community and unlock exclusive benefits. Get special discounts, early access, and VIP rewards!',
    imageUrl: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800&h=400&fit=crop',
    company: {
      name: company,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    cta: {
      text: 'Explore Brand',
      action: 'external',
      url: '#',
    },
    reward: {
      type: 'Welcome Bonus',
      value: '20% OFF',
    },
    highlights: [
      'Exclusive member discounts',
      'Early access to new products',
      'VIP customer support',
    ],
    gradient: 'from-purple-500 to-pink-600',
    skippable: true,
  }),

  rewardPromo: (rewardName: string, value: string): Advertisement => ({
    id: `reward-${Date.now()}`,
    type: 'reward',
    title: 'Special Offer!',
    subtitle: rewardName,
    description: 'Limited time offer! Complete the challenge to unlock this exclusive reward. Don\'t miss out!',
    imageUrl: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&h=400&fit=crop',
    cta: {
      text: 'Claim Reward',
      action: 'claim',
    },
    reward: {
      type: rewardName,
      value: value,
    },
    stats: {
      timeLeft: '6 hours',
    },
    highlights: [
      'Available for limited time only',
      'Easy to claim - just complete the task',
      'Share with friends for bonus',
    ],
    gradient: 'from-yellow-400 to-orange-500',
    skippable: false,
    countdown: 5,
  }),

  productPromo: (productName: string, company: string, discount: string): Advertisement => ({
    id: `product-${Date.now()}`,
    type: 'product',
    title: productName,
    subtitle: `New from ${company}`,
    description: 'Check out our latest product! Get exclusive early access discount when you shop now.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=400&fit=crop',
    company: {
      name: company,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    cta: {
      text: 'Shop Now',
      action: 'shop',
    },
    reward: {
      type: 'Early Bird Discount',
      value: discount,
    },
    highlights: [
      'Free shipping on first order',
      '30-day money back guarantee',
      'Premium quality guaranteed',
    ],
    gradient: 'from-green-500 to-emerald-600',
    skippable: true,
  }),
};
