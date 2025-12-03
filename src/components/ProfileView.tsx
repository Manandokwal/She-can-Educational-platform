import { Trophy, Star, Target, TrendingUp, Package, ChevronRight, Settings, Bell, HelpCircle, LogOut, Wallet, MessageCircle } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface User {
  username: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  level: number;
}

interface ProfileViewProps {
  user: User;
  onOrderHistoryClick?: () => void;
  onMessagesClick?: () => void;
  onLogout?: () => void;
}

export function ProfileView({ user, onOrderHistoryClick, onMessagesClick, onLogout }: ProfileViewProps) {
  const walletBalance = 850; // Mock wallet balance
  return (
    <div className="pb-20">
      <div className="p-4">
        <Card className="p-6 mb-4">
          <div className="flex flex-col items-center text-center">
            <Avatar className="w-20 h-20 mb-3">
              <AvatarFallback className="bg-purple-600 text-white text-xl">
                {user.avatar}
              </AvatarFallback>
            </Avatar>
            <h2>{user.name}</h2>
            <p className="text-muted-foreground mb-1">@{user.username}</p>
            <p className="text-sm text-muted-foreground mb-3">{user.email}</p>
            <Badge className="bg-purple-600">Level {user.level}</Badge>
          </div>

          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">Level Progress</span>
              <span className="text-sm text-muted-foreground">
                {user.points} / 3000 XP
              </span>
            </div>
            <Progress value={(user.points / 3000) * 100} className="h-2" />
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl">35</p>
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
                <p className="text-2xl">127</p>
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
                <p className="text-2xl">{user.points}</p>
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
                <p className="text-2xl">28%</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Win Rate</p>
          </Card>
        </div>

        {/* Wallet Balance */}
        <Card className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 text-white mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm opacity-90">Wallet Balance</p>
                <h3 className="text-white text-2xl">₹{walletBalance}</h3>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 opacity-75" />
          </div>
        </Card>

        <Card className="p-4 mb-6">
          <h3 className="mb-3">Recent Achievements</h3>
          <div className="space-y-3">
            {[
              { title: 'First Victory', desc: 'Win your first contest', date: '2 days ago' },
              { title: 'Speed Demon', desc: 'Complete 10 contests in 24 hours', date: '5 days ago' },
              { title: 'Top 10', desc: 'Reach top 10 in leaderboard', date: '1 week ago' },
            ].map((achievement, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p>{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.desc}</p>
                </div>
                <span className="text-xs text-muted-foreground">{achievement.date}</span>
              </div>
            ))}
          </div>
        </Card>

        <Separator className="my-6" />

        {/* Menu Options */}
        <div className="space-y-2">
          <button
            className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between"
            onClick={onMessagesClick}
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-teal-600" />
              <span>Messages</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button
            className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between"
            onClick={onOrderHistoryClick}
          >
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-orange-600" />
              <span>Order History</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-teal-600" />
              <span>Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-blue-600" />
              <span>Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full p-4 bg-white border border-border rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-purple-600" />
              <span>Help & Support</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button
            className="w-full p-4 bg-white border border-red-200 rounded-lg hover:shadow-md transition-all text-left flex items-center justify-between text-red-600"
            onClick={onLogout}
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </div>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
