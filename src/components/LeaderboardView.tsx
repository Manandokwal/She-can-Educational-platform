import { Trophy, Medal, Award } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';

interface LeaderboardEntry {
  rank: number;
  name: string;
  initials: string;
  score: number;
  wins: number;
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'Sarah Connor', initials: 'SC', score: 2850, wins: 45 },
  { rank: 2, name: 'Mike Johnson', initials: 'MJ', score: 2720, wins: 42 },
  { rank: 3, name: 'Emma Davis', initials: 'ED', score: 2650, wins: 38 },
  { rank: 4, name: 'John Doe', initials: 'JD', score: 2480, wins: 35 },
  { rank: 5, name: 'Alex Smith', initials: 'AS', score: 2350, wins: 32 },
  { rank: 6, name: 'Lisa Wang', initials: 'LW', score: 2200, wins: 28 },
  { rank: 7, name: 'Chris Brown', initials: 'CB', score: 2100, wins: 25 },
  { rank: 8, name: 'Nina Patel', initials: 'NP', score: 1980, wins: 22 },
];

export function LeaderboardView() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-orange-600" />;
    return <span className="text-muted-foreground">#{rank}</span>;
  };

  const getRankBgColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500/10 border-yellow-500/30';
    if (rank === 2) return 'bg-gray-400/10 border-gray-400/30';
    if (rank === 3) return 'bg-orange-500/10 border-orange-500/30';
    if (rank === 4) return 'bg-purple-500/10 border-purple-500/30';
    return '';
  };

  return (
    <div className="pb-20">
      <div className="p-4">
        <h2 className="mb-4">Top Players</h2>
        
        <div className="space-y-3">
          {leaderboardData.map((entry) => (
            <Card
              key={entry.rank}
              className={`p-4 ${getRankBgColor(entry.rank)}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 flex items-center justify-center">
                  {getRankIcon(entry.rank)}
                </div>

                <Avatar>
                  <AvatarFallback
                    className={
                      entry.rank <= 3
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }
                  >
                    {entry.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <p>{entry.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {entry.wins} Wins
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-purple-600">{entry.score}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
