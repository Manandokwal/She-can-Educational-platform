import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, UserPlus, UserMinus, Store, Trophy, Package, 
  Users, Award, MapPin, Link as LinkIcon, Calendar, TrendingUp
} from 'lucide-react';
import { Separator } from './ui/separator';

interface CompanyDetailsPageProps {
  companyId: string;
  onBack: () => void;
  onStoreClick: (companyId: string) => void;
  onContestClick: (contestId: string) => void;
}

export function CompanyDetailsPage({ 
  companyId, 
  onBack, 
  onStoreClick,
  onContestClick 
}: CompanyDetailsPageProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock company database
  const companyDatabase: Record<string, any> = {
    'company-1': {
      id: 'company-1',
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400',
      banner: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      description: 'Leading technology solutions provider offering innovative products and services for the modern digital world.',
      location: 'San Francisco, CA',
      founded: '2015',
      website: 'techcorp.com',
      verified: true,
      followers: 12500,
      stats: {
        totalProducts: 45,
        activeContests: 8,
        awardsDistributed: 1250,
        totalParticipants: 25000,
      },
    },
    'company-2': {
      id: 'company-2',
      name: 'GameZone',
      logo: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400',
      banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
      description: 'Premium gaming gear and accessories for professional and casual gamers worldwide.',
      location: 'Tokyo, Japan',
      founded: '2018',
      website: 'gamezone.com',
      verified: true,
      followers: 8900,
      stats: {
        totalProducts: 32,
        activeContests: 12,
        awardsDistributed: 890,
        totalParticipants: 18500,
      },
    },
  };

  const company = companyDatabase[companyId] || companyDatabase['company-1'];

  // Mock promoted contests
  const promotedContests = [
    {
      id: 'contest-1',
      title: 'Tech Innovation Challenge',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      reward: '₹50,000',
      participants: 2500,
      endsIn: '3 days',
      promoted: true,
    },
    {
      id: 'contest-2',
      title: 'Speed Coding Sprint',
      imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
      reward: '₹25,000',
      participants: 1800,
      endsIn: '5 days',
      promoted: true,
    },
  ];

  // Mock active contests
  const activeContests = [
    {
      id: 'contest-3',
      title: 'Tech Quiz Showdown',
      participants: 850,
      reward: '₹10,000',
      endsIn: '2 days',
    },
    {
      id: 'contest-4',
      title: 'Innovation Ideas',
      participants: 650,
      reward: '₹15,000',
      endsIn: '7 days',
    },
    {
      id: 'contest-5',
      title: 'Design Challenge',
      participants: 920,
      reward: '₹20,000',
      endsIn: '4 days',
    },
  ];

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing);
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
            <h3>Company Details</h3>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="relative h-48 bg-gradient-to-br from-orange-100 to-teal-100">
        <ImageWithFallback
          src={company.banner}
          alt={company.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Company Info */}
      <div className="px-4 mt-8 mb-4">
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-24 h-24 bg-white border-4 border-white rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
              <ImageWithFallback
                src={company.logo}
                alt={company.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 pt-8">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="truncate">{company.name}</h2>
                {company.verified && (
                  <Badge className="bg-teal-600 text-white">Verified</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {company.description}
              </p>
            </div>
          </div>

          {/* Company Meta */}
          <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-muted-foreground">
            {company.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{company.location}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Founded {company.founded}</span>
            </div>
            {company.website && (
              <div className="flex items-center gap-2 col-span-2">
                <LinkIcon className="w-4 h-4" />
                <a href="#" className="text-teal-600 hover:underline truncate">
                  {company.website}
                </a>
              </div>
            )}
          </div>

          {/* Followers */}
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">
              <span className="text-foreground">{company.followers.toLocaleString()}</span>
              <span className="text-muted-foreground"> followers</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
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
              onClick={() => onStoreClick(company.id)}
            >
              <Store className="w-4 h-4 mr-2" />
              Visit Store
            </Button>
          </div>
        </Card>
      </div>
<div className="px-4">
        <Tabs defaultValue="promoted" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="promoted">Promoted</TabsTrigger>
            <TabsTrigger value="active">Active Contests</TabsTrigger>
          </TabsList>

          {/* Promoted Contests */}
          <TabsContent value="promoted" className="space-y-3 mt-4">
            <h3>Promoted Contests</h3>
            {promotedContests.map((contest) => (
              <Card
                key={contest.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onContestClick(contest.id)}
              >
                <div className="flex gap-3 p-3">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={contest.imageUrl}
                      alt={contest.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-2 line-clamp-2">{contest.title}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-orange-600 text-white">
                        {contest.reward}
                      </Badge>
                      <Badge variant="secondary">Promoted</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{contest.participants}</span>
                      </div>
                      <span>Ends in {contest.endsIn}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Active Contests */}
          <TabsContent value="active" className="space-y-3 mt-4">
            <h3>Active Contests</h3>
            {activeContests.map((contest) => (
              <Card
                key={contest.id}
                className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onContestClick(contest.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="flex-1 truncate">{contest.title}</h4>
                  <Badge className="bg-orange-600 text-white ml-2">
                    {contest.reward}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{contest.participants}</span>
                  </div>
                  <span>Ends in {contest.endsIn}</span>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Stats */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl">{company.stats.totalProducts}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Products</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-2xl">{company.stats.activeContests}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Active Contests</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl">{(company.stats.awardsDistributed / 1000).toFixed(1)}K</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Awards Given</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl">{(company.stats.totalParticipants / 1000).toFixed(0)}K</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Participants</p>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      
    </div>
  );
}
