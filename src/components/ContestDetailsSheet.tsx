import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Trophy, Users, Clock, Calendar, Award, Lock, CheckCircle2, 
  XCircle, Play, Gift, Tag, CreditCard, Shield, Star, 
  FileText, History, ChevronRight, Crown
} from 'lucide-react';
import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';

interface ContestDetailsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contest: {
    title: string;
    subtitle: string;
    imageUrl: string;
    available: string;
    reward: string;
    participants?: number;
    duration?: string;
    difficulty?: string;
    description?: string;
  } | null;
}

export function ContestDetailsSheet({ open, onOpenChange, contest }: ContestDetailsSheetProps) {
  if (!contest) return null;

  // Mock data for levels
  const levels = [
    { id: 1, name: 'Beginner Quest', status: 'completed', score: 850, maxScore: 1000 },
    { id: 2, name: 'Intermediate Challenge', status: 'completed', score: 920, maxScore: 1000 },
    { id: 3, name: 'Advanced Trial', status: 'available', score: 0, maxScore: 1000 },
    { id: 4, name: 'Expert Showdown', status: 'locked', score: 0, maxScore: 1000 },
    { id: 5, name: 'Master Tournament', status: 'upcoming', score: 0, maxScore: 1000 },
  ];

  // Mock leaderboard data
  const leaderboard = [
    { rank: 1, name: 'Alex Chen', avatar: 'AC', score: 2850, level: 5 },
    { rank: 2, name: 'Sarah Miller', avatar: 'SM', score: 2720, level: 5 },
    { rank: 3, name: 'Mike Johnson', avatar: 'MJ', score: 2650, level: 4 },
    { rank: 4, name: 'Emma Davis', avatar: 'ED', score: 2480, level: 4 },
    { rank: 5, name: 'John Doe', avatar: 'JD', score: 2350, level: 4 },
  ];

  // Mock rewards data
  const rewards = [
    { type: 'product', title: 'Gaming Headset Pro', value: '1st Prize', icon: Gift, color: 'orange' },
    { type: 'coupon', title: '50% Off Voucher', value: 'Top 10', icon: Tag, color: 'teal' },
    { type: 'giftcard', title: '$100 Amazon Gift Card', value: '2nd-3rd Prize', icon: CreditCard, color: 'green' },
    { type: 'badge', title: 'Champion Badge', value: 'Winners', icon: Shield, color: 'purple' },
  ];

  // Mock sponsors data
  const sponsors = [
    { type: 'Title Sponsor', name: 'TechCorp Gaming', logo: null },
    { type: 'Co Sponsor', name: 'GameHub Pro', logo: null },
    { type: 'Media Sponsor', name: 'StreamTV', logo: null },
  ];

  // Previous editions
  const previousEditions = [
    { edition: 'Season 2', date: 'Sep 2024', participants: 2500, winner: 'Alex Chen' },
    { edition: 'Season 1', date: 'Jun 2024', participants: 1800, winner: 'Sarah Miller' },
  ];

  // Hall of fame
  const hallOfFame = [
    { name: 'Alex Chen', wins: 3, totalScore: 8550, avatar: 'AC' },
    { name: 'Sarah Miller', wins: 2, totalScore: 7200, avatar: 'SM' },
    { name: 'Mike Johnson', wins: 1, totalScore: 5800, avatar: 'MJ' },
  ];

  const getLevelIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'available':
        return <Play className="w-5 h-5 text-orange-600" />;
      case 'locked':
        return <Lock className="w-5 h-5 text-gray-400" />;
      case 'upcoming':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getLevelBadgeColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'available':
        return 'bg-orange-100 text-orange-700';
      case 'locked':
        return 'bg-gray-100 text-gray-500';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRewardColor = (color: string) => {
    const colors: Record<string, string> = {
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      teal: 'bg-teal-50 border-teal-200 text-teal-700',
      green: 'bg-green-50 border-green-200 text-green-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700',
    };
    return colors[color] || colors.orange;
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[90vh] p-0 flex flex-col">
        <div className="flex-shrink-0 bg-white border-b border-border">
          <SheetHeader className="p-4 pb-3">
            <SheetTitle>{contest.title}</SheetTitle>
            <SheetDescription>{contest.subtitle}</SheetDescription>
          </SheetHeader>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6 pb-24">
            {/* Hero Image */}
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={contest.imageUrl}
                alt={contest.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3 bg-orange-50 border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-4 h-4 text-orange-600" />
                  <p className="text-xs text-muted-foreground">Reward</p>
                </div>
                <p className="text-sm text-orange-700">{contest.reward}</p>
              </Card>
              
              <Card className="p-3 bg-green-50 border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-green-600" />
                  <p className="text-xs text-muted-foreground">Available</p>
                </div>
                <p className="text-sm text-green-700">{contest.available}</p>
              </Card>

              {contest.participants && (
                <Card className="p-3 bg-blue-50 border-blue-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-blue-600" />
                    <p className="text-xs text-muted-foreground">Participants</p>
                  </div>
                  <p className="text-sm text-blue-700">{contest.participants}</p>
                </Card>
              )}

              {contest.duration && (
                <Card className="p-3 bg-purple-50 border-purple-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-purple-600" />
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                  <p className="text-sm text-purple-700">{contest.duration}</p>
                </Card>
              )}
            </div>

            {/* Tabs for different sections */}
            <Tabs defaultValue="levels" className="w-full">
              <TabsList className="w-full grid grid-cols-4">
                <TabsTrigger value="levels">Levels</TabsTrigger>
                <TabsTrigger value="leaderboard">Ranks</TabsTrigger>
                <TabsTrigger value="rewards">Rewards</TabsTrigger>
                <TabsTrigger value="more">More</TabsTrigger>
              </TabsList>

              {/* Levels Tab */}
              <TabsContent value="levels" className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <h3>Contest Levels</h3>
                  <Badge variant="secondary">{levels.length} Levels</Badge>
                </div>
                {levels.map((level) => (
                  <Card
                    key={level.id}
                    className={`p-4 ${
                      level.status === 'available'
                        ? 'border-orange-300 bg-orange-50/50'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getLevelIcon(level.status)}</div>
                        <div>
                          <h4 className="mb-1">
                            Level {level.id}: {level.name}
                          </h4>
                          <Badge className={`text-xs ${getLevelBadgeColor(level.status)}`}>
                            {level.status}
                          </Badge>
                        </div>
                      </div>
                      {level.status === 'available' && (
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                          Play
                        </Button>
                      )}
                    </div>
                    {level.status === 'completed' && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Your Score</span>
                        <span className="text-green-600">
                          {level.score} / {level.maxScore}
                        </span>
                      </div>
                    )}
                  </Card>
                ))}
              </TabsContent>

              {/* Leaderboard Tab */}
              <TabsContent value="leaderboard" className="space-y-4 mt-4">
                <div>
                  <h3 className="mb-3">Overall Leaderboard</h3>
                  <div className="space-y-2">
                    {leaderboard.map((entry) => (
                      <Card
                        key={entry.rank}
                        className={`p-3 ${
                          entry.rank <= 3
                            ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 flex items-center justify-center">
                            {entry.rank === 1 && <Crown className="w-5 h-5 text-yellow-600" />}
                            {entry.rank === 2 && <Trophy className="w-5 h-5 text-gray-400" />}
                            {entry.rank === 3 && <Award className="w-5 h-5 text-orange-600" />}
                            {entry.rank > 3 && (
                              <span className="text-sm text-muted-foreground">#{entry.rank}</span>
                            )}
                          </div>

                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-teal-600 text-white text-sm">
                              {entry.avatar}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1">
                            <p className="text-sm">{entry.name}</p>
                            <p className="text-xs text-muted-foreground">Level {entry.level}</p>
                          </div>

                          <div className="text-right">
                            <p className="text-sm text-orange-600">{entry.score}</p>
                            <p className="text-xs text-muted-foreground">points</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3">Level 3 Leaderboard</h3>
                  <div className="space-y-2">
                    {leaderboard.slice(0, 3).map((entry) => (
                      <Card key={entry.rank} className="p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground">#{entry.rank}</span>
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-purple-600 text-white text-xs">
                                {entry.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{entry.name}</span>
                          </div>
                          <span className="text-sm text-purple-600">{entry.score - 200}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Rewards Tab */}
              <TabsContent value="rewards" className="space-y-4 mt-4">
                <h3>Contest Rewards</h3>
                <div className="space-y-3">
                  {rewards.map((reward, index) => {
                    const Icon = reward.icon;
                    return (
                      <button
                        key={index}
                        className={`w-full p-4 rounded-lg border-2 text-left transition-all hover:shadow-md ${getRewardColor(
                          reward.color
                        )}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/50 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="mb-1">{reward.title}</h4>
                            <p className="text-sm opacity-75">{reward.value}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 opacity-50" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3">Prize Distribution</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Crown className="w-5 h-5 text-yellow-600" />
                        <span className="text-sm">1st Place</span>
                      </div>
                      <span className="text-sm text-orange-600">200 Points + Product</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-gray-400" />
                        <span className="text-sm">2nd Place</span>
                      </div>
                      <span className="text-sm text-orange-600">100 Points + Gift Card</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-orange-600" />
                        <span className="text-sm">3rd Place</span>
                      </div>
                      <span className="text-sm text-orange-600">50 Points + Gift Card</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* More Tab */}
              <TabsContent value="more" className="space-y-6 mt-4">
                {/* Sponsors */}
                <div>
                  <h3 className="mb-3">Contest Sponsors</h3>
                  <div className="space-y-2">
                    {sponsors.map((sponsor, index) => (
                      <button
                        key={index}
                        className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg flex items-center justify-center">
                              <Star className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">{sponsor.type}</p>
                              <p className="text-sm">{sponsor.name}</p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Previous Editions */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <History className="w-5 h-5 text-muted-foreground" />
                    <h3>Previous Editions</h3>
                  </div>
                  <div className="space-y-2">
                    {previousEditions.map((edition, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4>{edition.edition}</h4>
                          <Badge variant="secondary">{edition.date}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground">Participants</p>
                            <p>{edition.participants}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Winner</p>
                            <p className="text-orange-600">{edition.winner}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Hall of Fame */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                    <h3>Hall of Fame</h3>
                  </div>
                  <div className="space-y-2">
                    {hallOfFame.map((player, index) => (
                      <Card key={index} className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-yellow-600 text-white">
                              {player.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="mb-1">{player.name}</p>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>{player.wins} Wins</span>
                              <span>•</span>
                              <span>{player.totalScore} pts</span>
                            </div>
                          </div>
                          <Crown className="w-6 h-6 text-yellow-600" />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Rules and Guidelines */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <h3>Rules & Guidelines</h3>
                  </div>
                  <Card className="p-4">
                    <div className="space-y-3 text-sm">
                      <div>
                        <h4 className="mb-1">Eligibility</h4>
                        <p className="text-muted-foreground">
                          All registered users can participate. Each level must be completed to unlock the next.
                        </p>
                      </div>
                      <div>
                        <h4 className="mb-1">Scoring</h4>
                        <p className="text-muted-foreground">
                          Points are awarded based on accuracy and speed. Bonus points for perfect scores.
                        </p>
                      </div>
                      <div>
                        <h4 className="mb-1">Attempts</h4>
                        <p className="text-muted-foreground">
                          Each level can be attempted up to 3 times. Your best score will be counted.
                        </p>
                      </div>
                      <div>
                        <h4 className="mb-1">Fair Play</h4>
                        <p className="text-muted-foreground">
                          Cheating or use of external tools will result in disqualification.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Fixed Bottom Action */}
        <div className="flex-shrink-0 p-4 bg-white border-t border-border">
          <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
            Start Playing
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
