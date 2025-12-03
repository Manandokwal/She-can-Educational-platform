import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Trophy, 
  Star, 
  Target, 
  Zap, 
  Award,
  CheckCircle2,
  Lock,
  Flame
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  type: 'skill-based' | 'behavior-based' | 'milestone' | 'streak';
  requirement: string;
  xp: number;
  icon: string;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
}

interface MiniMission {
  id: string;
  title: string;
  description: string;
  task: string;
  xp: number;
  completed: boolean;
}

interface AchievementLevelProps {
  levelData: {
    title: string;
    description: string;
    achievements: Achievement[];
    missions: MiniMission[];
    targetXP: number;
  };
  onComplete: (xp: number, passed: boolean) => void;
  onExit: () => void;
}

export function AchievementLevel({ levelData, onComplete, onExit }: AchievementLevelProps) {
  const [currentXP, setCurrentXP] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const progress = (currentXP / levelData.targetXP) * 100;
  const allCompleted = completedMissions.length === levelData.missions.length;

  useEffect(() => {
    // Check for auto-unlocking achievements
    checkAchievements();
  }, [currentXP, completedMissions, streak]);

  const checkAchievements = () => {
    levelData.achievements.forEach(achievement => {
      if (unlockedAchievements.includes(achievement.id)) return;

      let shouldUnlock = false;

      switch (achievement.type) {
        case 'milestone':
          shouldUnlock = currentXP >= (achievement.maxProgress || 0);
          break;
        case 'behavior-based':
          shouldUnlock = completedMissions.length >= (achievement.maxProgress || 0);
          break;
        case 'streak':
          shouldUnlock = streak >= (achievement.maxProgress || 0);
          break;
        case 'skill-based':
          // Would be based on performance metrics in real app
          shouldUnlock = Math.random() > 0.5; // Simulated
          break;
      }

      if (shouldUnlock) {
        unlockAchievement(achievement.id);
      }
    });
  };

  const unlockAchievement = (achievementId: string) => {
    const achievement = levelData.achievements.find(a => a.id === achievementId);
    if (!achievement) return;

    setUnlockedAchievements([...unlockedAchievements, achievementId]);
    setCurrentXP(currentXP + achievement.xp);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);
  };

  const completeMission = (missionId: string) => {
    const mission = levelData.missions.find(m => m.id === missionId);
    if (!mission || completedMissions.includes(missionId)) return;

    setCompletedMissions([...completedMissions, missionId]);
    setCurrentXP(currentXP + mission.xp);
    setStreak(streak + 1);

    // Check if level is complete
    if (completedMissions.length + 1 === levelData.missions.length) {
      setTimeout(() => {
        handleFinish();
      }, 1000);
    }
  };

  const handleFinish = () => {
    const passed = currentXP >= levelData.targetXP;
    setShowResult(true);
    onComplete(currentXP, passed);
  };

  const getAchievementIcon = (icon: string) => {
    switch (icon) {
      case 'star':
        return <Star className="w-6 h-6" />;
      case 'trophy':
        return <Trophy className="w-6 h-6" />;
      case 'zap':
        return <Zap className="w-6 h-6" />;
      case 'target':
        return <Target className="w-6 h-6" />;
      case 'flame':
        return <Flame className="w-6 h-6" />;
      default:
        return <Award className="w-6 h-6" />;
    }
  };

  if (showResult) {
    const passed = currentXP >= levelData.targetXP;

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
            {passed ? 'All Achievements Unlocked! 🏆' : 'Keep Going!'}
          </h2>
          <p className="text-4xl mb-2">{currentXP} XP</p>
          <p className="text-muted-foreground mb-6">
            {unlockedAchievements.length} / {levelData.achievements.length} achievements unlocked
          </p>
          <Button onClick={onExit} className="w-full">
            {passed ? 'Continue' : 'Try Again'}
          </Button>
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
            <p className="text-sm text-muted-foreground">Complete missions & unlock achievements</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-purple-600 mb-1">
              <Star className="w-4 h-4 fill-current" />
              <span>{currentXP} XP</span>
            </div>
            {streak > 0 && (
              <div className="flex items-center gap-1 text-orange-600 text-xs">
                <Flame className="w-3 h-3" />
                <span>{streak} streak</span>
              </div>
            )}
          </div>
        </div>
        <Progress value={progress} className="h-2" />
        <p className="text-xs text-muted-foreground mt-1">
          {currentXP} / {levelData.targetXP} XP to complete
        </p>
      </div>

      {/* Celebration Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="bg-white rounded-2xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="mb-2">Achievement Unlocked!</h3>
              <p className="text-2xl">🎉</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 space-y-6">
        {/* Mini Missions */}
        <div>
          <h4 className="mb-3 flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-600" />
            Mini Missions
          </h4>
          <div className="space-y-3">
            {levelData.missions.map((mission) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`bg-white border-2 rounded-xl p-4 transition-all ${
                  completedMissions.includes(mission.id)
                    ? 'border-green-600 bg-green-50/50'
                    : 'border-gray-200 hover:border-purple-600'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    completedMissions.includes(mission.id)
                      ? 'bg-green-600 text-white'
                      : 'bg-purple-100 text-purple-600'
                  }`}>
                    {completedMissions.includes(mission.id) ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Target className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h5 className="line-clamp-1">{mission.title}</h5>
                      <Badge variant="secondary" className="flex-shrink-0">
                        +{mission.xp} XP
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {mission.description}
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3">
                      <p className="text-xs text-blue-900">Task: {mission.task}</p>
                    </div>
                    {!completedMissions.includes(mission.id) && (
                      <Button 
                        onClick={() => completeMission(mission.id)}
                        size="sm"
                        className="w-full"
                      >
                        Complete Mission
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h4 className="mb-3 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            Achievements
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {levelData.achievements.map((achievement) => {
              const isUnlocked = unlockedAchievements.includes(achievement.id);
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`relative bg-white border-2 rounded-xl p-4 text-center transition-all ${
                    isUnlocked
                      ? 'border-yellow-600 bg-yellow-50/50'
                      : 'border-gray-200 opacity-60'
                  }`}
                >
                  {!isUnlocked && (
                    <div className="absolute top-2 right-2">
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                  
                  <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                    isUnlocked
                      ? 'bg-yellow-100 text-yellow-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {getAchievementIcon(achievement.icon)}
                  </div>
                  
                  <p className="text-sm mb-1 line-clamp-1">{achievement.title}</p>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {achievement.description}
                  </p>
                  
                  {achievement.maxProgress && (
                    <div className="mb-2">
                      <Progress 
                        value={isUnlocked ? 100 : ((achievement.progress || 0) / achievement.maxProgress) * 100} 
                        className="h-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        {isUnlocked ? achievement.maxProgress : achievement.progress || 0} / {achievement.maxProgress}
                      </p>
                    </div>
                  )}
                  
                  <Badge 
                    variant={isUnlocked ? 'default' : 'secondary'}
                    className={`text-xs ${isUnlocked ? 'bg-yellow-600' : ''}`}
                  >
                    +{achievement.xp} XP
                  </Badge>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Progress Summary */}
        {allCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl p-6 text-center"
          >
            <Trophy className="w-12 h-12 mx-auto mb-3" />
            <h4 className="text-white mb-2">All Missions Complete!</h4>
            <p className="text-white/90 text-sm">
              You've earned {currentXP} XP and unlocked {unlockedAchievements.length} achievements!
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
