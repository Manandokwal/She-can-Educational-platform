import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import {
  ArrowLeft, BookOpen, Clock, Users, Play, CheckCircle2,
  Lock, Star, Award, TrendingUp, Target, BookMarked,
  MessageCircle, Share2, ChevronRight
} from 'lucide-react';

interface LearningModuleDetailsPageProps {
  moduleId: string;
  onBack: () => void;
}

export function LearningModuleDetailsPage({ moduleId, onBack }: LearningModuleDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock module database
  const moduleDatabase: Record<string, any> = {
    'module-1': {
      id: 'module-1',
      title: 'Complete JavaScript Mastery',
      description: 'Master JavaScript from basics to advanced concepts including ES6+, async programming, and modern frameworks.',
      thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
      category: 'Programming',
      difficulty: 'Intermediate',
      status: 'in_progress',
      progress: 45,
      completedTopics: 9,
      totalTopics: 20,
      estimatedTime: '12 weeks',
      enrolledCount: 2500,
      rating: 4.8,
      reviewCount: 342,
      instructor: 'Sarah Johnson',
      instructorTitle: 'Senior Developer',
      instructorAvatar: 'SJ',
      lastUpdated: 'Oct 2024',
      language: 'English',
      certificateAvailable: true,
    },
    'module-2': {
      id: 'module-2',
      title: 'Data Structures & Algorithms',
      description: 'Learn essential data structures and algorithms for coding interviews and competitive programming.',
      thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
      category: 'Computer Science',
      difficulty: 'Advanced',
      status: 'not_started',
      progress: 0,
      completedTopics: 0,
      totalTopics: 25,
      estimatedTime: '16 weeks',
      enrolledCount: 1800,
      rating: 4.9,
      reviewCount: 256,
      instructor: 'Alex Chen',
      instructorTitle: 'Algorithm Expert',
      instructorAvatar: 'AC',
      lastUpdated: 'Sep 2024',
      language: 'English',
      certificateAvailable: true,
    },
  };

  const module = moduleDatabase[moduleId] || moduleDatabase['module-1'];

  // Mock topics/lessons
  const lessons = [
    {
      id: 1,
      title: 'Introduction to JavaScript',
      duration: '45 min',
      type: 'video',
      status: 'completed',
      locked: false,
    },
    {
      id: 2,
      title: 'Variables and Data Types',
      duration: '35 min',
      type: 'video',
      status: 'completed',
      locked: false,
    },
    {
      id: 3,
      title: 'Control Flow & Loops',
      duration: '50 min',
      type: 'video',
      status: 'completed',
      locked: false,
    },
    {
      id: 4,
      title: 'Functions Deep Dive',
      duration: '1h 10min',
      type: 'video',
      status: 'in_progress',
      locked: false,
    },
    {
      id: 5,
      title: 'Arrays and Objects',
      duration: '55 min',
      type: 'video',
      status: 'not_started',
      locked: false,
    },
    {
      id: 6,
      title: 'ES6+ Features',
      duration: '1h 20min',
      type: 'video',
      status: 'not_started',
      locked: true,
    },
    {
      id: 7,
      title: 'Async Programming',
      duration: '1h 30min',
      type: 'video',
      status: 'not_started',
      locked: true,
    },
  ];

  // Mock friends enrolled
  const friendsEnrolled = [
    { name: 'Alex Chen', avatar: 'AC', progress: 65 },
    { name: 'Sarah Miller', avatar: 'SM', progress: 80 },
    { name: 'Mike Johnson', avatar: 'MJ', progress: 45 },
    { name: 'Emma Davis', avatar: 'ED', progress: 30 },
    { name: 'John Doe', avatar: 'JD', progress: 55 },
  ];

  // Mock achievements
  const achievements = [
    { id: 1, title: 'First Lesson', icon: '🎯', earned: true },
    { id: 2, title: 'Week Streak', icon: '🔥', earned: true },
    { id: 3, title: 'Quiz Master', icon: '🏆', earned: false },
    { id: 4, title: 'Course Completed', icon: '🎓', earned: false },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'in_progress':
        return <Play className="w-5 h-5 text-orange-600" />;
      default:
        return <BookOpen className="w-5 h-5 text-gray-400" />;
    }
  };

  const getDifficultyColor = () => {
    switch (module.difficulty) {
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
            <h3>Learning Module</h3>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-48 bg-gradient-to-br from-orange-100 to-teal-100">
        <ImageWithFallback
          src={module.thumbnail}
          alt={module.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex gap-2 mb-2">
            <Badge className="bg-white/90 text-foreground">{module.category}</Badge>
            <Badge className={getDifficultyColor()}>{module.difficulty}</Badge>
          </div>
        </div>
      </div>

      {/* Module Info */}
      <div className="p-4 space-y-4">
        {/* Title */}
        <div>
          <h2 className="mb-2">{module.title}</h2>
          <p className="text-sm text-muted-foreground">{module.description}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <Star className="w-4 h-4 text-yellow-600" />
            </div>
            <p className="text-sm">{module.rating}</p>
            <p className="text-xs text-muted-foreground">Rating</p>
          </div>
          <div className="p-3 bg-teal-50 rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <Users className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-sm">{(module.enrolledCount / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Students</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <BookOpen className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-sm">{module.totalTopics}</p>
            <p className="text-xs text-muted-foreground">Lessons</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-sm">{module.estimatedTime.split(' ')[0]}</p>
            <p className="text-xs text-muted-foreground">Weeks</p>
          </div>
        </div>

        {/* Progress - Show only if in progress */}
        {module.status === 'in_progress' && (
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-teal-50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Your Progress</span>
              <span className="text-orange-600">{module.progress}%</span>
            </div>
            <Progress value={module.progress} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {module.completedTopics} of {module.totalTopics} lessons completed
            </p>
          </Card>
        )}

        {/* Action Button */}
        <Button 
          className={`w-full ${
            module.status === 'completed' 
              ? 'bg-green-600 hover:bg-green-700' 
              : module.status === 'in_progress'
              ? 'bg-orange-600 hover:bg-orange-700'
              : 'bg-teal-600 hover:bg-teal-700'
          } text-white`}
        >
          {module.status === 'completed' && (
            <>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Review Course
            </>
          )}
          {module.status === 'in_progress' && (
            <>
              <Play className="w-4 h-4 mr-2" />
              Continue Learning
            </>
          )}
          {module.status === 'not_started' && (
            <>
              <BookOpen className="w-4 h-4 mr-2" />
              Start Learning
            </>
          )}
        </Button>

        <Separator />

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* Instructor */}
            <Card className="p-4">
              <h4 className="mb-3">Instructor</h4>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-purple-600 text-white">
                    {module.instructorAvatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p>{module.instructor}</p>
                  <p className="text-sm text-muted-foreground">{module.instructorTitle}</p>
                </div>
              </div>
            </Card>

            {/* What You'll Learn */}
            <div>
              <h4 className="mb-3">What You'll Learn</h4>
              <Card className="p-4 space-y-2">
                {[
                  'Master core JavaScript concepts',
                  'Build real-world projects',
                  'Understand async programming',
                  'Learn modern ES6+ features',
                  'Debug like a professional',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </Card>
            </div>

            {/* Achievements */}
            <div>
              <h4 className="mb-3">Achievements</h4>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement) => (
                  <Card 
                    key={achievement.id} 
                    className={`p-4 text-center ${
                      achievement.earned ? 'bg-gradient-to-br from-yellow-50 to-orange-50' : 'opacity-50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <p className="text-sm">{achievement.title}</p>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Lessons Tab */}
          <TabsContent value="lessons" className="space-y-3 mt-4">
            <div className="flex items-center justify-between mb-2">
              <h4>Course Curriculum</h4>
              <p className="text-sm text-muted-foreground">
                {module.completedTopics}/{module.totalTopics}
              </p>
            </div>
            {lessons.map((lesson, index) => (
              <Card 
                key={lesson.id} 
                className={`p-4 ${
                  lesson.locked ? 'opacity-60' : 'cursor-pointer hover:shadow-md transition-shadow'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {lesson.locked ? (
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Lock className="w-5 h-5 text-gray-400" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        {getStatusIcon(lesson.status)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-muted-foreground">Lesson {lesson.id}</span>
                      {lesson.status === 'completed' && (
                        <Badge className="bg-green-100 text-green-700 text-xs">Done</Badge>
                      )}
                    </div>
                    <p className="text-sm truncate">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                  </div>
                  {!lesson.locked && <ChevronRight className="w-5 h-5 text-muted-foreground" />}
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-4 mt-4">
            {/* Friends Enrolled */}
            <div>
              <h4 className="mb-3">Friends Learning This ({friendsEnrolled.length})</h4>
              <div className="space-y-2">
                {friendsEnrolled.map((friend, index) => (
                  <Card key={index} className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-purple-600 text-white">
                          {friend.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm mb-1">{friend.name}</p>
                        <div className="flex items-center gap-2">
                          <Progress value={friend.progress} className="h-1 flex-1" />
                          <span className="text-xs text-muted-foreground">
                            {friend.progress}%
                          </span>
                        </div>
                      </div>
                      <button className="text-teal-600 text-sm hover:underline">
                        Message
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Discussion */}
            <div>
              <h4 className="mb-3">Recent Discussions</h4>
              <Card className="p-4">
                <button className="w-full flex items-center justify-center gap-2 text-teal-600 hover:text-teal-700">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">Join the discussion</span>
                </button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
