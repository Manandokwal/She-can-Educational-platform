import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BookOpen, Clock, Users, Play, CheckCircle2, 
  BarChart3, Award, TrendingUp 
} from 'lucide-react';

interface LearningModuleCardProps {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'not_started' | 'in_progress' | 'completed';
  progress: number;
  totalTopics: number;
  completedTopics: number;
  estimatedTime: string;
  enrolledCount: number;
  rating: number;
  topics: string[];
  friends: Array<{ name: string; avatar: string }>;
  onClick: (moduleId: string) => void;
}

export function LearningModuleCard({
  id,
  title,
  description,
  thumbnail,
  category,
  difficulty,
  status,
  progress,
  totalTopics,
  completedTopics,
  estimatedTime,
  enrolledCount,
  rating,
  topics,
  friends,
  onClick,
}: LearningModuleCardProps) {
  const getStatusButton = () => {
    if (status === 'completed') {
      return (
        <Button 
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={() => onClick(id)}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Completed
        </Button>
      );
    } else if (status === 'in_progress') {
      return (
        <Button 
          className="w-full bg-orange-600 hover:bg-orange-700 text-white"
          onClick={() => onClick(id)}
        >
          <Play className="w-4 h-4 mr-2" />
          Resume Learning
        </Button>
      );
    } else {
      return (
        <Button 
          className="w-full bg-teal-600 hover:bg-teal-700 text-white"
          onClick={() => onClick(id)}
        >
          <BookOpen className="w-4 h-4 mr-2" />
          Start Learning
        </Button>
      );
    }
  };

  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-orange-100 text-orange-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Thumbnail */}
      <div className="relative h-40 bg-gradient-to-br from-orange-100 to-teal-100">
        <ImageWithFallback
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-white/90 text-foreground">{category}</Badge>
          <Badge className={getDifficultyColor()}>{difficulty}</Badge>
        </div>
        {status === 'completed' && (
          <div className="absolute top-3 right-3">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        {/* Title & Description */}
        <div>
          <h4 className="mb-1 line-clamp-2">{title}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{estimatedTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            <span>{totalTopics} topics</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{enrolledCount}</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="w-3 h-3 text-yellow-600" />
            <span>{rating}</span>
          </div>
        </div>

        {/* Progress Section - Only show for in_progress */}
        {status === 'in_progress' && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-orange-600">
                {completedTopics}/{totalTopics} topics
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {progress}% completed
            </p>
          </div>
        )}

        {/* Topics Preview */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Topics covered:</p>
          <div className="flex flex-wrap gap-1">
            {topics.slice(0, 3).map((topic, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs"
              >
                {topic}
              </Badge>
            ))}
            {topics.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{topics.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Friends Section */}
        {friends.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {friends.slice(0, 3).map((friend, index) => (
                <Avatar key={index} className="w-6 h-6 border-2 border-white">
                  <AvatarFallback className="bg-purple-600 text-white text-xs">
                    {friend.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {friends.length === 1 
                ? `${friends[0].name} started this`
                : friends.length === 2
                ? `${friends[0].name} and ${friends[1].name} started`
                : `${friends[0].name} and ${friends.length - 1} others started`
              }
            </p>
          </div>
        )}

        {/* Action Button */}
        {getStatusButton()}
      </div>
    </Card>
  );
}
