import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, UserPlus, UserMinus, MessageCircle, Trophy, 
  Star, Target, TrendingUp, Shield, Award, Crown, Calendar,
  MapPin, Mail, Link as LinkIcon
} from 'lucide-react';
import { Separator } from './ui/separator';

interface PlayerProfilePageProps {
  playerId: string;
  onBack: () => void;
  onMessageClick?: (playerId: string) => void;
}

export function PlayerProfilePage({ playerId, onBack, onMessageClick }: PlayerProfilePageProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock player data
  const player = {
    id: playerId,
    name: 'Alex Chen',
    username: '@alexchen_pro',
    avatar: 'AC',
    level: 28,
    xp: 8450,
    maxXp: 10000,
    bio: 'Professional gamer and contest enthusiast. Love solving puzzles and challenging my mind. Top 10 player in multiple categories!',
    location: 'San Francisco, CA',
    joinDate: 'January 2024',
    website: 'alexchen.pro',
    isOnline: true,
    followers: 1250,
    following: 486,
    stats: {
      totalWins: 89,
      contestsPlayed: 342,
      totalPoints: 15680,
      winRate: 26,
      avgScore: 850,
      highestStreak: 12,
    },
    badges: [
      { id: 1, name: 'Champion', rarity: 'Legendary', icon: Crown, color: 'yellow' },
      { id: 2, name: 'Elite Player', rarity: 'Epic', icon: Shield, color: 'purple' },
      { id: 3, name: 'Speed Runner', rarity: 'Rare', icon: Award, color: 'blue' },
      { id: 4, name: 'Master Mind', rarity: 'Epic', icon: Star, color: 'purple' },
    ],
    recentAchievements: [
      { title: 'Top 10 Streak', desc: 'Ranked in top 10 for 5 contests in a row', date: '2 days ago' },
      { title: 'Perfect Score', desc: 'Achieved 100% in Brain Bender', date: '1 week ago' },
      { title: 'Speed Demon', desc: 'Completed 10 contests in 24 hours', date: '2 weeks ago' },
    ],
    topRankings: [
      { contest: 'Brain Bender Bonanza', rank: 3, score: 2850, date: 'Oct 14, 2025' },
      { contest: 'Speed Math Sprint', rank: 1, score: 3200, date: 'Oct 10, 2025' },
      { contest: 'Word Master Challenge', rank: 5, score: 2680, date: 'Oct 5, 2025' },
      { contest: 'Gaming Gauntlet', rank: 2, score: 2920, date: 'Sep 28, 2025' },
    ],
  };

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing);
  };

  const getRarityColor = (rarity: string) => {
    const colors: Record<string, string> = {
      Common: 'bg-gray-100 border-gray-300',
      Rare: 'bg-blue-100 border-blue-300',
      Epic: 'bg-purple-100 border-purple-300',
      Legendary: 'bg-yellow-100 border-yellow-300',
    };
    return colors[rarity] || colors.Common;
  };

  return (
    <div className="min-h-screen bg-white pb-20">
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
            <h3>Player Profile</h3>
          </div>
        </div>
      </div>

      {/* Profile Header */}
      <div className="p-4">
        <Card className="p-6 mb-4">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-3">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="bg-teal-600 text-white text-2xl">
                  {player.avatar}
                </AvatarFallback>
              </Avatar>
              {player.isOnline && (
                <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-4 border-white rounded-full" />
              )}
            </div>
            <h2 className="mb-1">{player.name}</h2>
            <p className="text-sm text-muted-foreground mb-3">{player.username}</p>
            <Badge className="bg-purple-600 mb-4">Level {player.level}</Badge>

            {/* Bio */}
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              {player.bio}
            </p>

            {/* Info */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mb-4">
              {player.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{player.location}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {player.joinDate}</span>
              </div>
              {player.website && (
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-4 h-4" />
                  <a href="#" className="text-teal-600 hover:underline">
                    {player.website}
                  </a>
                </div>
              )}
            </div>

            {/* Followers/Following */}
            <div className="flex items-center gap-6 mb-4">
              <div className="text-center">
                <p className="text-xl">{player.followers}</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-xl">{player.following}</p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 w-full">
              <Button
                className={`flex-1 ${
                  isFollowing
                    ? 'bg-gray-100 text-foreground hover:bg-gray-200'
                    : 'bg-orange-600 hover:bg-orange-700 text-white'
                }`}
                onClick={handleFollowToggle}
              >
                {isFollowing ? (
                  <>
                    <UserMinus className="w-4 h-4 mr-2" />
                    Unfollow
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Follow
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onMessageClick?.(playerId)}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>

            {/* Level Progress */}
            <div className="mt-6 w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm">Level Progress</span>
                <span className="text-sm text-muted-foreground">
                  {player.xp} / {player.maxXp} XP
                </span>
              </div>
              <Progress value={(player.xp / player.maxXp) * 100} className="h-2" />
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl">{player.stats.totalWins}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Total Wins</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl">{player.stats.contestsPlayed}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Contests Played</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl">{player.stats.totalPoints}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Total Points</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl">{player.stats.winRate}%</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Win Rate</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="badges" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="rankings">Rankings</TabsTrigger>
          </TabsList>

          {/* Badges Tab */}
          <TabsContent value="badges" className="space-y-3 mt-4">
            <h3>Earned Badges</h3>
            <div className="grid grid-cols-2 gap-3">
              {player.badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <Card
                    key={badge.id}
                    className={`p-4 border-2 ${getRarityColor(badge.rarity)}`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 mb-2 rounded-full bg-white flex items-center justify-center">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <p className="text-sm mb-1">{badge.name}</p>
                      <Badge variant="secondary" className="text-xs">
                        {badge.rarity}
                      </Badge>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-3 mt-4">
            <h3>Recent Achievements</h3>
            {player.recentAchievements.map((achievement, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="mb-1">{achievement.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {achievement.desc}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {achievement.date}
                  </span>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Rankings Tab */}
          <TabsContent value="rankings" className="space-y-3 mt-4">
            <h3>Top Rankings</h3>
            {player.topRankings.map((ranking, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="flex-1 truncate">{ranking.contest}</p>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {ranking.rank === 1 && <Crown className="w-5 h-5 text-yellow-600" />}
                    {ranking.rank === 2 && <Trophy className="w-5 h-5 text-gray-400" />}
                    {ranking.rank === 3 && <Award className="w-5 h-5 text-orange-600" />}
                    <Badge
                      className={
                        ranking.rank === 1
                          ? 'bg-yellow-100 text-yellow-700'
                          : ranking.rank === 2
                          ? 'bg-gray-100 text-gray-700'
                          : ranking.rank === 3
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-blue-100 text-blue-700'
                      }
                    >
                      #{ranking.rank}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Score: {ranking.score}</span>
                  <span>{ranking.date}</span>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
