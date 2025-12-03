import { useState } from 'react';
import { motion } from 'motion/react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  UserPlus, 
  Crown, 
  MessageCircle, 
  Settings, 
  LogOut,
  Copy,
  Check
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role: 'leader' | 'member';
  joinedAt: string;
  online: boolean;
}

interface Team {
  id: string;
  name: string;
  code: string;
  members: TeamMember[];
  maxMembers: number;
  createdAt: string;
}

interface TeamManagementSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contestId: string;
  onTeamCreated?: (team: Team) => void;
  onTeamJoined?: (team: Team) => void;
  onOpenTeamChat?: (teamId: string) => void;
}

export function TeamManagementSheet({
  open,
  onOpenChange,
  contestId,
  onTeamCreated,
  onTeamJoined,
  onOpenTeamChat,
}: TeamManagementSheetProps) {
  const [activeTab, setActiveTab] = useState('my-team');
  const [teamName, setTeamName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Mock current team - in real app would come from state/API
  const [currentTeam, setCurrentTeam] = useState<Team | null>({
    id: 'team-1',
    name: 'The Champions',
    code: 'CHAMP2024',
    maxMembers: 5,
    createdAt: '2024-01-15',
    members: [
      {
        id: '1',
        name: 'You',
        avatar: 'YO',
        role: 'leader',
        joinedAt: '2024-01-15',
        online: true,
      },
      {
        id: '2',
        name: 'Alex Chen',
        avatar: 'AC',
        role: 'member',
        joinedAt: '2024-01-16',
        online: true,
      },
      {
        id: '3',
        name: 'Sarah Miller',
        avatar: 'SM',
        role: 'member',
        joinedAt: '2024-01-16',
        online: false,
      },
    ],
  });

  const handleCreateTeam = () => {
    if (!teamName.trim()) return;

    const newTeam: Team = {
      id: `team-${Date.now()}`,
      name: teamName,
      code: generateTeamCode(),
      maxMembers: 5,
      createdAt: new Date().toISOString(),
      members: [
        {
          id: 'current-user',
          name: 'You',
          avatar: 'YO',
          role: 'leader',
          joinedAt: new Date().toISOString(),
          online: true,
        },
      ],
    };

    setCurrentTeam(newTeam);
    setTeamName('');
    setActiveTab('my-team');
    onTeamCreated?.(newTeam);
  };

  const handleJoinTeam = () => {
    if (!joinCode.trim()) return;

    // Simulate joining team
    const team: Team = {
      id: `team-joined-${Date.now()}`,
      name: 'Joined Team',
      code: joinCode,
      maxMembers: 5,
      createdAt: new Date().toISOString(),
      members: [
        {
          id: 'leader',
          name: 'Team Leader',
          avatar: 'TL',
          role: 'leader',
          joinedAt: new Date().toISOString(),
          online: true,
        },
        {
          id: 'current-user',
          name: 'You',
          avatar: 'YO',
          role: 'member',
          joinedAt: new Date().toISOString(),
          online: true,
        },
      ],
    };

    setCurrentTeam(team);
    setJoinCode('');
    setActiveTab('my-team');
    onTeamJoined?.(team);
  };

  const handleCopyCode = () => {
    if (currentTeam) {
      navigator.clipboard.writeText(currentTeam.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleLeaveTeam = () => {
    setCurrentTeam(null);
    setActiveTab('create');
  };

  const handleRemoveMember = (memberId: string) => {
    if (!currentTeam) return;
    setCurrentTeam({
      ...currentTeam,
      members: currentTeam.members.filter(m => m.id !== memberId),
    });
  };

  const generateTeamCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Team Management</SheetTitle>
        </SheetHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="my-team" disabled={!currentTeam}>
              My Team
            </TabsTrigger>
            <TabsTrigger value="create" disabled={!!currentTeam}>
              Create
            </TabsTrigger>
            <TabsTrigger value="join" disabled={!!currentTeam}>
              Join
            </TabsTrigger>
          </TabsList>

          {/* My Team Tab */}
          <TabsContent value="my-team" className="space-y-4 mt-4">
            {currentTeam ? (
              <>
                {/* Team Info */}
                <div className="bg-gradient-to-br from-teal-500 to-blue-600 text-white rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-white mb-1">{currentTeam.name}</h3>
                      <p className="text-white/80 text-sm">
                        {currentTeam.members.length} / {currentTeam.maxMembers} members
                      </p>
                    </div>
                    <Crown className="w-6 h-6 text-yellow-300" />
                  </div>

                  <div className="bg-white/20 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-xs mb-1">Team Code</p>
                      <p className="text-white font-mono text-lg">{currentTeam.code}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCopyCode}
                      className="text-white hover:bg-white/20"
                    >
                      {copiedCode ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Team Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onOpenTeamChat?.(currentTeam.id)}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Team Chat
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </div>

                {/* Members List */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm">Team Members</h4>
                    {currentTeam.members.length < currentTeam.maxMembers && (
                      <Button size="sm" variant="outline">
                        <UserPlus className="w-4 h-4 mr-1" />
                        Invite
                      </Button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {currentTeam.members.map((member) => (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <Avatar>
                          <AvatarFallback>{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm truncate">{member.name}</p>
                            {member.role === 'leader' && (
                              <Crown className="w-3 h-3 text-yellow-600" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Joined {new Date(member.joinedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            member.online ? 'bg-green-500' : 'bg-gray-300'
                          }`} />
                          {member.role !== 'leader' && member.id !== 'current-user' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRemoveMember(member.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Leave Team */}
                <Button
                  variant="outline"
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={handleLeaveTeam}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Leave Team
                </Button>
              </>
            ) : (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">You're not in a team yet</p>
                <div className="flex gap-2">
                  <Button onClick={() => setActiveTab('create')} className="flex-1">
                    Create Team
                  </Button>
                  <Button onClick={() => setActiveTab('join')} variant="outline" className="flex-1">
                    Join Team
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Create Team Tab */}
          <TabsContent value="create" className="space-y-4 mt-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="mb-2">Create Your Team</h3>
              <p className="text-sm text-muted-foreground">
                Start a new team and invite your friends to join
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm mb-2 block">Team Name</label>
                <Input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name..."
                  maxLength={30}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {teamName.length} / 30 characters
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm mb-2">Team Benefits:</h4>
                <ul className="text-sm text-blue-900 space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Collaborate on team challenges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Share progress and achievements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Compete together in team contests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Private team chat for coordination</span>
                  </li>
                </ul>
              </div>

              <Button
                onClick={handleCreateTeam}
                disabled={!teamName.trim()}
                className="w-full"
                size="lg"
              >
                Create Team
              </Button>
            </div>
          </TabsContent>

          {/* Join Team Tab */}
          <TabsContent value="join" className="space-y-4 mt-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="mb-2">Join a Team</h3>
              <p className="text-sm text-muted-foreground">
                Enter a team code to join an existing team
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm mb-2 block">Team Code</label>
                <Input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Enter 6-digit code..."
                  maxLength={8}
                  className="font-mono text-lg text-center"
                />
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-sm text-purple-900">
                  <strong>💡 Tip:</strong> Ask your team leader to share the team code with you. 
                  You can find it in the team settings.
                </p>
              </div>

              <Button
                onClick={handleJoinTeam}
                disabled={!joinCode.trim()}
                className="w-full"
                size="lg"
              >
                Join Team
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
