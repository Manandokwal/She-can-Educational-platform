import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Swords, 
  Trophy, 
  Zap, 
  Clock,
  Users,
  Crown,
  Target
} from 'lucide-react';

interface Opponent {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  score?: number;
  progress?: number;
}

interface ChallengeModeWrapperProps {
  enabled: boolean;
  mode?: 'head-to-head' | 'battle-royale' | 'team-vs-team';
  timeLimit?: number;
  onChallengeComplete?: (result: 'win' | 'lose' | 'draw', score: number) => void;
  children: React.ReactNode;
}

export function ChallengeModeWrapper({
  enabled,
  mode = 'head-to-head',
  timeLimit = 300,
  onChallengeComplete,
  children,
}: ChallengeModeWrapperProps) {
  const [isSearching, setIsSearching] = useState(true);
  const [isChallengeActive, setIsChallengeActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [playerScore, setPlayerScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<'win' | 'lose' | 'draw'>('draw');

  // Mock opponents
  const [opponents, setOpponents] = useState<Opponent[]>([
    {
      id: '1',
      name: 'Alex Thunder',
      avatar: 'AT',
      rating: 1850,
      score: 0,
      progress: 0,
    },
  ]);

  useEffect(() => {
    if (!enabled) return;

    // Simulate matchmaking
    if (isSearching) {
      const searchTimeout = setTimeout(() => {
        setIsSearching(false);
        setIsChallengeActive(true);
      }, 3000);
      return () => clearTimeout(searchTimeout);
    }
  }, [enabled, isSearching]);

  useEffect(() => {
    if (!isChallengeActive) return;

    // Timer countdown
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleChallengeEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate opponent progress
    const opponentInterval = setInterval(() => {
      setOpponents(prev => prev.map(opp => ({
        ...opp,
        score: opp.score! + Math.floor(Math.random() * 15),
        progress: Math.min((opp.progress || 0) + Math.random() * 10, 100),
      })));
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(opponentInterval);
    };
  }, [isChallengeActive]);

  const handleChallengeEnd = () => {
    setIsChallengeActive(false);
    
    // Determine result
    const opponentScore = opponents[0]?.score || 0;
    let finalResult: 'win' | 'lose' | 'draw';
    
    if (playerScore > opponentScore) {
      finalResult = 'win';
    } else if (playerScore < opponentScore) {
      finalResult = 'lose';
    } else {
      finalResult = 'draw';
    }

    setResult(finalResult);
    setShowResult(true);
    onChallengeComplete?.(finalResult, playerScore);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!enabled) {
    return <>{children}</>;
  }

  if (isSearching) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Swords className="w-8 h-8 text-orange-600" />
          </motion.div>
          
          <h2 className="mb-2">Finding Opponent...</h2>
          <p className="text-muted-foreground mb-6">
            Matching you with a player of similar skill level
          </p>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Mode:</span>
              <Badge variant="secondary">{mode === 'head-to-head' ? 'Head-to-Head' : mode}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Time Limit:</span>
              <Badge variant="outline">{timeLimit}s</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Your Rating:</span>
              <Badge className="bg-orange-100 text-orange-700 border-0">1750</Badge>
            </div>
          </div>

          <div className="mt-6">
            <Progress value={66} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Searching...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            result === 'win' 
              ? 'bg-green-100' 
              : result === 'lose'
              ? 'bg-red-100'
              : 'bg-blue-100'
          }`}>
            {result === 'win' ? (
              <Trophy className="w-10 h-10 text-green-600" />
            ) : result === 'lose' ? (
              <Target className="w-10 h-10 text-red-600" />
            ) : (
              <Swords className="w-10 h-10 text-blue-600" />
            )}
          </div>

          <h2 className="mb-2">
            {result === 'win' ? 'Victory! 🎉' : result === 'lose' ? 'Defeat' : 'Draw'}
          </h2>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">You</p>
                <p className="text-3xl">{playerScore}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">{opponents[0]?.name}</p>
                <p className="text-3xl">{opponents[0]?.score}</p>
              </div>
            </div>

            {result === 'win' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-900">
                  <strong>+25 Rating</strong> · Winning Streak: 3
                </p>
              </div>
            )}
          </div>

          <Button className="w-full" size="lg">
            Continue
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Challenge Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Swords className="w-5 h-5" />
            <span>Challenge Mode</span>
            {mode === 'head-to-head' && (
              <Badge className="bg-white/20 border-0 text-white">1v1</Badge>
            )}
          </div>

          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
            timeRemaining < 60 ? 'bg-red-800' : 'bg-white/20'
          }`}>
            <Clock className="w-4 h-4" />
            <span className="font-mono">{formatTime(timeRemaining)}</span>
          </div>
        </div>
      </div>

      {/* Opponent Panel */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-4">
            {/* Player */}
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-teal-100 text-teal-700">YO</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">You</p>
                <div className="flex items-center gap-2">
                  <Progress value={playerScore} className="h-1 flex-1" />
                  <span className="text-xs text-muted-foreground">{playerScore}</span>
                </div>
              </div>
              <Crown className="w-5 h-5 text-teal-600" />
            </div>

            {/* Opponent */}
            {opponents[0] && (
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-orange-100 text-orange-700">
                    {opponents[0].avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{opponents[0].name}</p>
                  <div className="flex items-center gap-2">
                    <Progress value={opponents[0].progress} className="h-1 flex-1" />
                    <span className="text-xs text-muted-foreground">{opponents[0].score}</span>
                  </div>
                </div>
                <Zap className="w-5 h-5 text-orange-600" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live Updates */}
      <AnimatePresence>
        {Math.random() > 0.95 && opponents[0] && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-32 right-4 z-50 bg-orange-600 text-white px-4 py-2 rounded-full shadow-lg"
          >
            <p className="text-sm">
              {opponents[0].name} scored +{Math.floor(Math.random() * 10 + 5)} points!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content with padding for headers */}
      <div className="pt-32">
        {children}
      </div>
    </div>
  );
}
