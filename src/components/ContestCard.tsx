import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Users } from 'lucide-react';

interface ContestCardProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  available: string;
  reward: string;
  participants?: number;
  difficulty?: string;
  sponsored?: boolean;
  participantAvatars?: Array<{ name: string; avatar: string }>;
  onClick?: () => void;
}

export function ContestCard({
  title,
  subtitle,
  imageUrl,
  available,
  reward,
  participants,
  difficulty,
  sponsored = false,
  participantAvatars = [],
  onClick,
}: ContestCardProps) {
  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-orange-100 text-orange-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Badges on image */}
        <div className="absolute top-2 left-2 flex gap-2">
          {sponsored && (
            <Badge className="bg-orange-600 text-white">Sponsored</Badge>
          )}
          {difficulty && (
            <Badge className={getDifficultyColor()}>{difficulty}</Badge>
          )}
        </div>
      </div>
      <div className="p-4">
        <h4 className="mb-1">{title}</h4>
        {subtitle && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {subtitle}
          </p>
        )}
        
        {/* Participants Section */}
        {participantAvatars.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            <div className="flex -space-x-2">
              {participantAvatars.slice(0, 3).map((participant, index) => (
                <Avatar key={index} className="w-6 h-6 border-2 border-white">
                  <AvatarFallback className="bg-purple-600 text-white text-xs">
                    {participant.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {participants 
                ? `${participants} participating` 
                : `${participantAvatars[0]?.name} and ${participantAvatars.length - 1} others`
              }
            </p>
          </div>
        )}

        {/* Stats with participants count if no avatars */}
        {participantAvatars.length === 0 && participants && (
          <div className="flex items-center gap-1 mb-3 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{participants} participating</span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Available</p>
            <p className="text-green-600">{available}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground mb-1">Reward</p>
            <p className="text-orange-600">{reward}</p>
          </div>
        </div>
      </div>
    </button>
  );
}
