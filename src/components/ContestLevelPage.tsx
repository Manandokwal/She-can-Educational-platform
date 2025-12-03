import { useState } from 'react';
import { QuizLevel } from './levels/QuizLevel';
import { SubjectiveLevel } from './levels/SubjectiveLevel';
import { SubmissionLevel } from './levels/SubmissionLevel';
import { TimedSpeedLevel } from './levels/TimedSpeedLevel';
import { PuzzleLevel } from './levels/PuzzleLevel';
import { SimulationLevel } from './levels/SimulationLevel';
import { VideoAudioLevel } from './levels/VideoAudioLevel';
import { CollaborativeLevel } from './levels/CollaborativeLevel';
import { ExplorationLevel } from './levels/ExplorationLevel';
import { AchievementLevel } from './levels/AchievementLevel';
import { BrandEngagementLevel } from './levels/BrandEngagementLevel';
import { SocialVisibilityLevel } from './levels/SocialVisibilityLevel';
import { CustomerConversionLevel } from './levels/CustomerConversionLevel';
import { LoyaltyQuestLevel } from './levels/LoyaltyQuestLevel';
import { AIProctoringWrapper } from './AIProctoringWrapper';
import { ChallengeModeWrapper } from './ChallengeModeWrapper';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Trophy, 
  Lock, 
  CheckCircle2, 
  Clock,
  FileText,
  Upload,
  Zap,
  ArrowLeft,
  Star,
  Puzzle,
  Gamepad2,
  Video,
  Users,
  MapPin,
  Award,
  Shield,
  Swords,
  Heart,
  Share2,
  ShoppingCart,
  Crown
} from 'lucide-react';
import { motion } from 'motion/react';

export interface LevelDefinition {
  id: string;
  number: number;
  title: string;
  description: string;
  type: 'quiz' | 'subjective' | 'submission' | 'speed' | 'puzzle' | 'simulation' | 'video' | 'collaborative' | 'exploration' | 'achievement' | 'brand-engagement' | 'social-visibility' | 'customer-conversion' | 'loyalty-quest';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  timeLimit?: number;
  locked: boolean;
  completed: boolean;
  score?: number;
  data: any; // Level-specific data
  aiProctored?: boolean;
  challengeMode?: boolean;
  challengeType?: 'head-to-head' | 'battle-royale' | 'team-vs-team';
}

interface ContestLevelPageProps {
  contestTitle: string;
  levels: LevelDefinition[];
  onBack: () => void;
  onLevelComplete: (levelId: string, score: number, passed: boolean) => void;
}

export function ContestLevelPage({
  contestTitle,
  levels,
  onBack,
  onLevelComplete,
}: ContestLevelPageProps) {
  const [activeLevel, setActiveLevel] = useState<string | null>(null);

  const completedLevels = levels.filter(l => l.completed).length;
  const totalPoints = levels.reduce((sum, l) => sum + (l.score || 0), 0);
  const progress = (completedLevels / levels.length) * 100;

  const handleStartLevel = (levelId: string) => {
    setActiveLevel(levelId);
  };

  const handleLevelComplete = (levelId: string, score: number, passed: boolean) => {
    onLevelComplete(levelId, score, passed);
    setActiveLevel(null);
  };

  const handleExitLevel = () => {
    setActiveLevel(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-orange-100 text-orange-700';
      case 'hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz':
        return <FileText className="w-5 h-5" />;
      case 'subjective':
        return <FileText className="w-5 h-5" />;
      case 'submission':
        return <Upload className="w-5 h-5" />;
      case 'speed':
        return <Zap className="w-5 h-5" />;
      case 'puzzle':
        return <Puzzle className="w-5 h-5" />;
      case 'simulation':
        return <Gamepad2 className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
      case 'collaborative':
        return <Users className="w-5 h-5" />;
      case 'exploration':
        return <MapPin className="w-5 h-5" />;
      case 'achievement':
        return <Award className="w-5 h-5" />;
      case 'brand-engagement':
        return <Heart className="w-5 h-5" />;
      case 'social-visibility':
        return <Share2 className="w-5 h-5" />;
      case 'customer-conversion':
        return <ShoppingCart className="w-5 h-5" />;
      case 'loyalty-quest':
        return <Crown className="w-5 h-5" />;
      default:
        return <Trophy className="w-5 h-5" />;
    }
  };

  // Render active level
  if (activeLevel) {
    const level = levels.find(l => l.id === activeLevel);
    if (!level) return null;

    const renderLevelContent = () => {
      switch (level.type) {
        case 'quiz':
          return (
            <QuizLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'subjective':
          return (
            <SubjectiveLevel
              levelData={level.data}
              onComplete={() => handleLevelComplete(level.id, 0, true)}
              onExit={handleExitLevel}
            />
          );
        case 'submission':
          return (
            <SubmissionLevel
              levelData={level.data}
              onComplete={() => handleLevelComplete(level.id, 0, true)}
              onExit={handleExitLevel}
            />
          );
        case 'speed':
          return (
            <TimedSpeedLevel
              levelData={level.data}
              onComplete={(score) => handleLevelComplete(level.id, score, true)}
              onExit={handleExitLevel}
            />
          );
        case 'puzzle':
          return (
            <PuzzleLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'simulation':
          return (
            <SimulationLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'video':
          return (
            <VideoAudioLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'collaborative':
          return (
            <CollaborativeLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'exploration':
          return (
            <ExplorationLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'achievement':
          return (
            <AchievementLevel
              levelData={level.data}
              onComplete={(xp, passed) => handleLevelComplete(level.id, xp, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'brand-engagement':
          return (
            <BrandEngagementLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'social-visibility':
          return (
            <SocialVisibilityLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'customer-conversion':
          return (
            <CustomerConversionLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        case 'loyalty-quest':
          return (
            <LoyaltyQuestLevel
              levelData={level.data}
              onComplete={(score, passed) => handleLevelComplete(level.id, score, passed)}
              onExit={handleExitLevel}
            />
          );
        default:
          return (
            <div className="min-h-screen flex items-center justify-center p-6">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  This level type is coming soon!
                </p>
                <Button onClick={handleExitLevel}>Go Back</Button>
              </div>
            </div>
          );
      }
    };

    const levelContent = renderLevelContent();

    // Wrap with AI Proctoring if enabled
    const proctoredContent = level.aiProctored ? (
      <AIProctoringWrapper
        enabled={true}
        strictMode={level.difficulty === 'hard'}
        allowedViolations={3}
        onViolationLimitReached={() => {
          handleLevelComplete(level.id, 0, false);
          handleExitLevel();
        }}
      >
        {levelContent}
      </AIProctoringWrapper>
    ) : levelContent;

    // Wrap with Challenge Mode if enabled
    if (level.challengeMode) {
      return (
        <ChallengeModeWrapper
          enabled={true}
          mode={level.challengeType || 'head-to-head'}
          timeLimit={level.timeLimit || 300}
          onChallengeComplete={(result, score) => {
            handleLevelComplete(level.id, score, result === 'win' || result === 'draw');
            handleExitLevel();
          }}
        >
          {proctoredContent}
        </ChallengeModeWrapper>
      );
    }

    return proctoredContent;
  }

  // Level selection screen
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h2 className="line-clamp-1">{contestTitle}</h2>
              <p className="text-sm text-muted-foreground">
                {completedLevels} / {levels.length} levels completed
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-orange-600">
                <Star className="w-4 h-4 fill-current" />
                <span>{totalPoints}</span>
              </div>
              <p className="text-xs text-muted-foreground">points</p>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Levels List */}
      <div className="p-4 space-y-3">
        {levels.map((level) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: level.number * 0.05 }}
          >
            <div
              className={`bg-white border-2 rounded-xl p-4 transition-all ${
                level.locked
                  ? 'border-gray-200 opacity-60'
                  : level.completed
                  ? 'border-green-600'
                  : 'border-teal-600 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Level Number Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    level.completed
                      ? 'bg-green-600 text-white'
                      : level.locked
                      ? 'bg-gray-200 text-gray-400'
                      : 'bg-teal-600 text-white'
                  }`}
                >
                  {level.completed ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : level.locked ? (
                    <Lock className="w-5 h-5" />
                  ) : (
                    <span className="text-lg">{level.number}</span>
                  )}
                </div>

                {/* Level Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="line-clamp-1 mb-1">{level.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {level.description}
                      </p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className={getDifficultyColor(level.difficulty)}>
                      {level.difficulty}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      {getTypeIcon(level.type)}
                      {level.type}
                    </Badge>
                    {level.timeLimit && (
                      <Badge variant="outline" className="gap-1">
                        <Clock className="w-3 h-3" />
                        {level.timeLimit}s
                      </Badge>
                    )}
                    {level.aiProctored && (
                      <Badge className="bg-blue-600 text-white gap-1">
                        <Shield className="w-3 h-3" />
                        AI Proctored
                      </Badge>
                    )}
                    {level.challengeMode && (
                      <Badge className="bg-purple-600 text-white gap-1">
                        <Swords className="w-3 h-3" />
                        Challenge
                      </Badge>
                    )}
                    <Badge variant="secondary">{level.points} pts</Badge>
                  </div>

                  {/* Score Display for Completed */}
                  {level.completed && level.score !== undefined && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Your Score</span>
                        <span className="text-green-600">{level.score}%</span>
                      </div>
                      <Progress value={level.score} className="h-1" />
                    </div>
                  )}

                  {/* Action Button */}
                  <Button
                    onClick={() => handleStartLevel(level.id)}
                    disabled={level.locked}
                    className="w-full"
                    variant={level.completed ? 'outline' : 'default'}
                    size="sm"
                  >
                    {level.locked
                      ? 'Complete previous levels'
                      : level.completed
                      ? 'Play Again'
                      : 'Start Level'}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Card */}
      {completedLevels === levels.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-4 mb-4"
        >
          <div className="bg-gradient-to-br from-teal-500 to-blue-600 text-white rounded-xl p-6 text-center">
            <Trophy className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-white mb-2">Contest Completed! 🎉</h3>
            <p className="text-white/90 mb-4">
              You've completed all levels in this contest!
            </p>
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-2xl mb-1">{totalPoints}</p>
              <p className="text-sm text-white/90">Total Points Earned</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
