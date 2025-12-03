import { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ContestCard } from './components/ContestCard';
import { PromotedCard } from './components/PromotedCard';
import { CompanyCard } from './components/CompanyCard';
import { SearchSheet } from './components/SearchSheet';
import { NotificationSheet } from './components/NotificationSheet';
import { AIChatbot } from './components/AIChatbot';
import { ContestDetailsPage } from './components/ContestDetailsPage';
import { ProductListPage } from './components/ProductListPage';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { CouponDetailsPage } from './components/CouponDetailsPage';
import { GiftCardDetailsPage } from './components/GiftCardDetailsPage';
import { BadgeDetailsPage } from './components/BadgeDetailsPage';
import { OrderHistoryPage } from './components/OrderHistoryPage';
import { ChatPage } from './components/ChatPage';
import { PlayerProfilePage } from './components/PlayerProfilePage';
import { CompaniesListPage } from './components/CompaniesListPage';
import { CompanyDetailsPage } from './components/CompanyDetailsPage';
import { CompanyStorePage } from './components/CompanyStorePage';
import { ContestsListPage } from './components/ContestsListPage';
import { ContestLevelPage, LevelDefinition } from './components/ContestLevelPage';
import { LearningModuleCard } from './components/LearningModuleCard';
import { LearningModuleDetailsPage } from './components/LearningModuleDetailsPage';
import { LearningModulesListPage } from './components/LearningModulesListPage';
import { GameRollPage } from './components/GameRollPage';
import { LeaderboardView } from './components/LeaderboardView';
import { ProfileView } from './components/ProfileView';
import { ContestAdvertisement, Advertisement, advertisementTemplates } from './components/ContestAdvertisement';
import { getLevelsForContest } from './contest-data';
import { Button } from './components/ui/button';
import { Filter, ChevronRight } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './components/ui/dropdown-menu';

import { LoginPage } from './components/LoginPage';
import coursesData from './courses.json';

type ViewType = 'home' | 'contestDetails' | 'contestLevels' | 'contestsList' | 'productList' | 'product' | 'coupon' | 'giftcard' | 'badge' | 'orderHistory' | 'chat' | 'playerProfile' | 'companiesList' | 'companyDetails' | 'companyStore' | 'learningModule' | 'learningModulesList' | 'gameRoll';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedContest, setSelectedContest] = useState<any>(null);
  const [selectedRewardId, setSelectedRewardId] = useState<string>('');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>('');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('');
  const [contestLevels, setContestLevels] = useState<LevelDefinition[]>([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentAd, setCurrentAd] = useState<Advertisement | null>(null);
  const [showAd, setShowAd] = useState(false);
  const [user, setUser] = useState<any>(null);

  const handleLogin = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
    setCurrentView('home');
  };

  // Get courses based on user's selected skills
  const getUserCourses = () => {
    if (!user || !user.skills || user.skills.length === 0) {
      return [];
    }

    const userCourses: any[] = [];
    user.skills.forEach((skill: string) => {
      const skillCourses = coursesData.courses[skill as keyof typeof coursesData.courses];
      if (skillCourses) {
        skillCourses.forEach((course: any) => {
          userCourses.push({
            ...course,
            skill: skill,
            title: course.title,
            subtitle: course.description,
            imageUrl: course.imageUrl,
            available: `${course.duration} • ${course.modules} modules`,
            reward: `${course.level} Level`,
            category: skill,
            participants: Math.floor(Math.random() * 5000) + 500,
            duration: course.duration,
            difficulty: course.level,
          });
        });
      }
    });
    return userCourses;
  };

  // Get quiz questions based on user's selected skills
  const getUserQuizQuestions = () => {
    if (!user || !user.skills || user.skills.length === 0) {
      return [];
    }

    const allQuestions: any[] = [];
    user.skills.forEach((skill: string) => {
      const skillQuestions = coursesData.quizzes[skill as keyof typeof coursesData.quizzes];
      if (skillQuestions) {
        skillQuestions.forEach((question: any) => {
          allQuestions.push({
            ...question,
            skill: skill,
          });
        });
      }
    });
    return allQuestions;
  };

  const promotedContests = [
    {
      title: 'Adi Test 5aug11:14pm',
      imageUrl: 'https://images.unsplash.com/photo-1758598497271-691207e1586d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NjA1MTg4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Computer Graphics Quiz',
      imageUrl: 'https://images.unsplash.com/photo-1750776418412-1548a2b3f4b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc2MDU2MTQxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      badge: 'Sponsored',
    },
    {
      title: 'Weekend Challenge',
      imageUrl: 'https://images.unsplash.com/photo-1620098255118-a5e1a0ee92b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMHB1enpsZXxlbnwxfHx8fDE3NjA1ODEwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const contests = [
    {
      title: 'TechCorp Brand Challenge',
      subtitle: 'Learn about our brand and win rewards',
      imageUrl: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800&h=400&fit=crop',
      available: 'Oct 1 - Oct 31',
      reward: '450 Points + Coupons',
      category: 'Brand',
      company: 'TechCorp',
      participants: 3250,
      duration: '45 minutes',
      difficulty: 'Easy',
      sponsored: true,
      participantAvatars: [
        { name: 'Alex Chen', avatar: 'AC' },
        { name: 'Sarah Miller', avatar: 'SM' },
        { name: 'Mike Johnson', avatar: 'MJ' },
      ],
      description: 'Discover TechCorp brand story, products, and values. Complete challenges to earn exclusive rewards and discounts!',
    },
    {
      title: 'Testing',
      subtitle: 'Master JavaScript fundamentals',
      imageUrl: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop',
      available: 'Oct 5 - Oct 20',
      reward: '600 Points + Certificate',
      category: 'Learning',
      company: 'CodeAcademy',
      participants: 1850,
      duration: '60 minutes',
      difficulty: 'Medium',
      sponsored: true,
      participantAvatars: [
        { name: 'Emma Davis', avatar: 'ED' },
        { name: 'John Doe', avatar: 'JD' },
      ],
      description: 'Learn JavaScript through interactive coding challenges. Test your skills with quizzes, coding exercises, and speed rounds.',
    },
    {
      title: 'Brain Bender Bonanza',
      subtitle: 'Sharpen your mind with challenging puzzles',
      imageUrl: 'https://images.unsplash.com/photo-1620098255118-a5e1a0ee92b6?w=800&h=400&fit=crop',
      available: 'Oct 10 - Nov 10',
      reward: '600 Points',
      category: 'Puzzle',
      company: 'MindGames',
      participants: 2620,
      duration: '45 minutes',
      difficulty: 'Hard',
      sponsored: true,
      participantAvatars: [
        { name: 'Lisa Wang', avatar: 'LW' },
        { name: 'Tom Brown', avatar: 'TB' },
        { name: 'Nina Patel', avatar: 'NP' },
      ],
      description: 'Challenge yourself with mind-bending puzzles! Test your logic with patterns, sequences, riddles, and brain teasers.',
    },
    {
      title: 'Word Master Challenge',
      subtitle: 'Showcase your creativity with writing',
      imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=400&fit=crop',
      available: 'Oct 15 - Oct 30',
      reward: '400 Points',
      category: 'Creative',
      company: 'CreativeHub',
      participants: 1420,
      duration: '60 minutes',
      difficulty: 'Medium',
      sponsored: false,
      participantAvatars: [],
      description: 'Express yourself through creative writing and design challenges. Share your stories and artistic creations!',
    },
    {
      title: 'FitLife Fitness Quest',
      subtitle: 'Discover health products and earn rewards',
      imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=400&fit=crop',
      available: 'Oct 8 - Oct 25',
      reward: '350 Points + 40% Discount',
      category: 'Shopping',
      company: 'FitLife',
      participants: 2150,
      duration: '30 minutes',
      difficulty: 'Easy',
      sponsored: true,
      participantAvatars: [
        { name: 'Rachel Green', avatar: 'RG' },
        { name: 'Chris Evans', avatar: 'CE' },
      ],
      description: 'Explore FitLife products, watch demos, and complete the customer journey to unlock amazing discounts!',
    },
    {
      title: 'GameZone Ultimate',
      subtitle: 'Achieve VIP status through loyalty challenges',
      imageUrl: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=800&h=400&fit=crop',
      available: 'Oct 12 - Nov 30',
      reward: 'VIP Membership + 600 Points',
      category: 'Loyalty',
      company: 'GameZone',
      participants: 5420,
      duration: '90 minutes',
      difficulty: 'Hard',
      sponsored: true,
      participantAvatars: [
        { name: 'David Kim', avatar: 'DK' },
        { name: 'Jessica Lee', avatar: 'JL' },
        { name: 'Marcus Wright', avatar: 'MW' },
      ],
      description: 'Complete daily missions and loyalty quests to unlock VIP membership with exclusive perks and rewards!',
    },
    {
      title: 'Team Innovation Challenge',
      subtitle: 'Collaborate with your team to solve problems',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
      available: 'Oct 20 - Nov 15',
      reward: '800 Points (Team)',
      category: 'Team',
      company: 'InnovateCo',
      participants: 890,
      duration: '120 minutes',
      difficulty: 'Medium',
      sponsored: true,
      participantAvatars: [
        { name: 'Team Alpha', avatar: 'TA' },
        { name: 'Squad Beta', avatar: 'SB' },
      ],
      description: 'Form a team and collaborate on creative challenges. Brainstorm, vote, and present your innovative solutions!',
    },
  ];

  const companies = [
    {
      id: 'company-1',
      name: 'TechCorp',
      logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
      description: 'Leading technology solutions provider',
      followers: 12500,
      products: 45,
      contests: 8,
      verified: true,
    },
    {
      id: 'company-2',
      name: 'GameZone',
      logoUrl: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200',
      description: 'Gaming gear and accessories',
      followers: 8900,
      products: 32,
      contests: 12,
      verified: true,
    },
    {
      id: 'company-3',
      name: 'FitLife',
      logoUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200',
      description: 'Premium fitness and wellness products',
      followers: 15200,
      products: 28,
      contests: 5,
      verified: true,
    },
    {
      id: 'company-4',
      name: 'SmartHome',
      logoUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
      description: 'Smart home solutions',
      followers: 6700,
      products: 19,
      contests: 3,
      verified: false,
    },
    {
      id: 'company-5',
      name: 'AudioPro',
      logoUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
      description: 'Premium audio equipment',
      followers: 9800,
      products: 24,
      contests: 6,
      verified: true,
    },
    {
      id: 'company-6',
      name: 'StyleHub',
      logoUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
      description: 'Fashion and lifestyle brand',
      followers: 11300,
      products: 56,
      contests: 4,
      verified: true,
    },
  ];

  // Learning modules data
  const learningModules = [
    {
      id: 'module-1',
      title: 'Complete JavaScript Mastery',
      description: 'Master JavaScript from basics to advanced concepts including ES6+, async programming, and modern frameworks.',
      thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
      category: 'Programming',
      difficulty: 'Intermediate' as const,
      status: 'in_progress' as const,
      progress: 45,
      totalTopics: 20,
      completedTopics: 9,
      estimatedTime: '12 weeks',
      enrolledCount: 2500,
      rating: 4.8,
      topics: ['Variables', 'Functions', 'Objects', 'Arrays', 'ES6+', 'Async/Await'],
      friends: [
        { name: 'Alex Chen', avatar: 'AC' },
        { name: 'Sarah Miller', avatar: 'SM' },
        { name: 'Mike Johnson', avatar: 'MJ' },
      ],
    },
    {
      id: 'module-2',
      title: 'Data Structures & Algorithms',
      description: 'Learn essential data structures and algorithms for coding interviews and competitive programming.',
      thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
      category: 'Computer Science',
      difficulty: 'Advanced' as const,
      status: 'not_started' as const,
      progress: 0,
      totalTopics: 25,
      completedTopics: 0,
      estimatedTime: '16 weeks',
      enrolledCount: 1800,
      rating: 4.9,
      topics: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Sorting', 'Dynamic Programming'],
      friends: [
        { name: 'Emma Davis', avatar: 'ED' },
        { name: 'John Doe', avatar: 'JD' },
      ],
    },
    {
      id: 'module-3',
      title: 'UI/UX Design Fundamentals',
      description: 'Learn the principles of user interface and user experience design to create beautiful and functional apps.',
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      category: 'Design',
      difficulty: 'Beginner' as const,
      status: 'completed' as const,
      progress: 100,
      totalTopics: 15,
      completedTopics: 15,
      estimatedTime: '8 weeks',
      enrolledCount: 3200,
      rating: 4.7,
      topics: ['Color Theory', 'Typography', 'Layout', 'Prototyping', 'User Research'],
      friends: [
        { name: 'Lisa Wang', avatar: 'LW' },
      ],
    },
    {
      id: 'module-4',
      title: 'Python for Data Science',
      description: 'Master Python programming and data analysis techniques with pandas, numpy, and matplotlib.',
      thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
      category: 'Data Science',
      difficulty: 'Intermediate' as const,
      status: 'not_started' as const,
      progress: 0,
      totalTopics: 22,
      completedTopics: 0,
      estimatedTime: '14 weeks',
      enrolledCount: 2100,
      rating: 4.8,
      topics: ['Python Basics', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
      friends: [],
    },
  ];

  const categories = ['All', 'Brand', 'Learning', 'Puzzle', 'Creative', 'Shopping', 'Loyalty', 'Team'];

  const filteredContests =
    categoryFilter === 'All'
      ? contests
      : contests.filter((c) => c.category === categoryFilter);

  const handleContestClick = (contest: any) => {
    setSelectedContest(contest);
    setCurrentView('contestDetails');
    // Initialize contest levels when viewing contest
    initializeContestLevels(contest);
  };

  const initializeContestLevels = (contest: any) => {
    // Load contest-specific levels from the data file
    const contestLevels = getLevelsForContest(contest.title);
    setContestLevels(contestLevels);
  };

  // Old code preserved for reference - can be removed
  const initializeContestLevelsOld = (contest: any) => {
    // Sample levels for the contest - in real app this would come from API
    const sampleLevels: LevelDefinition[] = [
      {
        id: 'level-1',
        number: 1,
        title: 'Quick Fire Quiz',
        description: 'Test your basic knowledge with rapid-fire questions',
        type: 'quiz',
        difficulty: 'easy',
        points: 100,
        timeLimit: 180,
        locked: false,
        completed: false,
        data: {
          title: 'Quick Fire Quiz',
          description: 'Answer as many questions correctly as you can!',
          questions: [
            {
              id: 'q1',
              question: 'What is the capital of France?',
              type: 'multiple-choice',
              options: ['London', 'Berlin', 'Paris', 'Madrid'],
              correctAnswer: 2,
              points: 10,
              explanation: 'Paris is the capital and most populous city of France.',
            },
            {
              id: 'q2',
              question: 'Is JavaScript the same as Java?',
              type: 'true-false',
              correctAnswer: false,
              points: 10,
              explanation: 'JavaScript and Java are completely different programming languages.',
            },
            {
              id: 'q3',
              question: 'What does HTML stand for?',
              type: 'multiple-choice',
              options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
              correctAnswer: 0,
              points: 10,
              explanation: 'HTML stands for Hyper Text Markup Language.',
            },
          ],
          timeLimit: 180,
          passingScore: 60,
        },
      },
      {
        id: 'level-2',
        number: 2,
        title: 'Creative Writing Challenge',
        description: 'Express your thoughts and showcase your writing skills',
        type: 'subjective',
        difficulty: 'medium',
        points: 150,
        locked: false,
        completed: false,
        data: {
          title: 'Creative Writing Challenge',
          description: 'Answer the following questions with thoughtful, detailed responses',
          questions: [
            {
              id: 'q1',
              question: 'Describe your favorite hobby and why you enjoy it.',
              type: 'essay',
              wordLimit: 500,
              minWords: 100,
              points: 50,
              rubric: [
                'Clear and engaging writing style',
                'Personal examples and details',
                'Proper grammar and spelling',
                'Stays within word limit',
              ],
            },
            {
              id: 'q2',
              question: 'What is one skill you would like to learn and why?',
              type: 'short-answer',
              wordLimit: 200,
              minWords: 50,
              points: 50,
            },
            {
              id: 'q3',
              question: 'If you could travel anywhere in the world, where would you go and what would you do there?',
              type: 'essay',
              wordLimit: 400,
              minWords: 100,
              points: 50,
              rubric: [
                'Descriptive and imaginative',
                'Well-organized response',
                'Shows research or knowledge of the destination',
              ],
            },
          ],
        },
      },
      {
        id: 'level-3',
        number: 3,
        title: 'Code Challenge',
        description: 'Submit your code solution for a programming challenge',
        type: 'submission',
        difficulty: 'hard',
        points: 200,
        locked: false,
        completed: false,
        data: {
          title: 'Code Challenge',
          description: 'Complete the programming tasks and submit your solutions',
          tasks: [
            {
              id: 'task-1',
              title: 'Algorithm Implementation',
              description: 'Implement a function that reverses a string without using built-in reverse methods.',
              type: 'code',
              points: 100,
              requirements: [
                'Code must be in JavaScript, Python, or Java',
                'Include comments explaining your approach',
                'Test cases must pass',
              ],
            },
            {
              id: 'task-2',
              title: 'GitHub Repository',
              description: 'Share a link to your GitHub repository containing the complete solution.',
              type: 'link',
              points: 50,
              requirements: [
                'Repository must be public',
                'Include a README with instructions',
                'Code must be well-commented',
              ],
            },
            {
              id: 'task-3',
              title: 'Documentation',
              description: 'Upload a PDF document explaining your solution approach and time complexity analysis.',
              type: 'file',
              acceptedFormats: ['pdf', 'doc', 'docx'],
              maxFileSize: 5,
              points: 50,
              requirements: [
                'Clear explanation of algorithm',
                'Time and space complexity analysis',
                'Examples and edge cases',
              ],
            },
          ],
        },
      },
      {
        id: 'level-4',
        number: 4,
        title: 'Speed Round Blitz',
        description: 'Answer as many questions as possible in limited time',
        type: 'speed',
        difficulty: 'hard',
        points: 250,
        timeLimit: 120,
        locked: false,
        completed: false,
        data: {
          title: 'Speed Round Blitz',
          description: 'Type your answers quickly! Build a streak for bonus points!',
          questions: [
            { id: 'q1', question: '2 + 2 = ?', answer: '4', points: 10 },
            { id: 'q2', question: 'Capital of Japan?', answer: 'Tokyo', points: 10 },
            { id: 'q3', question: 'H2O is?', answer: 'Water', points: 10 },
            { id: 'q4', question: '10 × 5 = ?', answer: '50', points: 10 },
            { id: 'q5', question: 'Opposite of hot?', answer: 'Cold', points: 10 },
            { id: 'q6', question: 'First US President?', answer: 'Washington', points: 15 },
            { id: 'q7', question: 'Days in a week?', answer: '7', points: 10 },
            { id: 'q8', question: 'Speed of light symbol?', answer: 'c', points: 15 },
          ],
          timeLimit: 120,
          mode: 'blitz' as const,
        },
      },
      {
        id: 'level-5',
        number: 5,
        title: 'Logic Puzzle Master',
        description: 'Solve challenging puzzles using logic and reasoning',
        type: 'puzzle',
        difficulty: 'medium',
        points: 180,
        timeLimit: 600,
        locked: false,
        completed: false,
        data: {
          title: 'Logic Puzzle Master',
          description: 'Test your problem-solving skills with these brain teasers',
          tasks: [
            {
              id: 'puzzle-1',
              type: 'drag-drop',
              question: 'Arrange the programming languages by their release year (oldest to newest)',
              data: {
                items: [
                  { id: '1', text: 'JavaScript' },
                  { id: '2', text: 'Python' },
                  { id: '3', text: 'C' },
                  { id: '4', text: 'Java' },
                ],
                instruction: 'Drag to reorder the languages chronologically',
              },
              correctAnswer: ['3', '2', '4', '1'],
              points: 50,
              hint: 'C was created in the 1970s',
            },
            {
              id: 'puzzle-2',
              type: 'pattern',
              question: 'What comes next in this sequence?',
              data: {
                pattern: ['2', '4', '8', '16'],
                options: ['20', '24', '32', '64'],
              },
              correctAnswer: 2,
              points: 60,
              hint: 'Each number is multiplied by 2',
            },
            {
              id: 'puzzle-3',
              type: 'logic-grid',
              question: 'Complete this Sudoku-style 4x4 grid',
              data: {
                initialGrid: [
                  ['1', '', '3', ''],
                  ['', '3', '', '1'],
                  ['3', '', '1', ''],
                  ['', '1', '', '3'],
                ],
                editableCells: [
                  { row: 0, col: 1 }, { row: 0, col: 3 },
                  { row: 1, col: 0 }, { row: 1, col: 2 },
                  { row: 2, col: 1 }, { row: 2, col: 3 },
                  { row: 3, col: 0 }, { row: 3, col: 2 },
                ],
                possibleValues: ['1', '2', '3', '4'],
                instruction: 'Fill so each row and column has 1-4',
              },
              correctAnswer: [
                ['1', '2', '3', '4'],
                ['4', '3', '2', '1'],
                ['3', '4', '1', '2'],
                ['2', '1', '4', '3'],
              ],
              points: 70,
              hint: 'No number can repeat in a row or column',
            },
          ],
          timeLimit: 600,
          allowHints: true,
        },
      },
      {
        id: 'level-6',
        number: 6,
        title: 'Business Simulation',
        description: 'Make strategic decisions in a business scenario',
        type: 'simulation',
        difficulty: 'hard',
        points: 200,
        locked: false,
        completed: false,
        aiProctored: true,
        data: {
          title: 'Business Simulation',
          description: 'Navigate a challenging business scenario',
          startNodeId: 'start',
          maxPoints: 200,
          nodes: {
            start: {
              id: 'start',
              type: 'scenario',
              text: 'You are the CEO of a struggling tech startup. Your company has 3 months of runway left. What is your first priority?',
              choices: [
                { id: 'c1', text: 'Focus on acquiring new customers', nextNodeId: 'customer', points: 30 },
                { id: 'c2', text: 'Reduce costs and extend runway', nextNodeId: 'cost', points: 50 },
                { id: 'c3', text: 'Seek additional funding', nextNodeId: 'funding', points: 40 },
              ],
            },
            customer: {
              id: 'customer',
              type: 'outcome',
              text: 'Your team focuses on sales. You acquire 10 new customers but burn through cash quickly.',
              outcomeType: 'neutral',
              choices: [{ id: 'c4', text: 'Continue', nextNodeId: 'decision2', points: 0 }],
            },
            cost: {
              id: 'cost',
              type: 'outcome',
              text: 'You cut costs strategically. Runway extends to 6 months. Morale dips slightly but team understands.',
              outcomeType: 'success',
              choices: [{ id: 'c5', text: 'Continue', nextNodeId: 'decision2', points: 30 }],
            },
            funding: {
              id: 'funding',
              type: 'outcome',
              text: 'You pitch to investors but get lukewarm responses. They want to see more traction first.',
              outcomeType: 'neutral',
              choices: [{ id: 'c6', text: 'Continue', nextNodeId: 'decision2', points: 10 }],
            },
            decision2: {
              id: 'decision2',
              type: 'choice',
              text: 'A competitor offers to acquire your company for $2M. What do you do?',
              choices: [
                { id: 'c7', text: 'Accept the offer', nextNodeId: 'accept', points: 40 },
                { id: 'c8', text: 'Decline and keep building', nextNodeId: 'decline', points: 60 },
              ],
            },
            accept: {
              id: 'accept',
              type: 'outcome',
              text: 'You accept the acquisition. Your team joins the competitor. A safe outcome, but you wonder what could have been.',
              outcomeType: 'neutral',
              isEnding: true,
            },
            decline: {
              id: 'decline',
              type: 'outcome',
              text: 'You decline and double down on your vision. 6 months later, you close a $5M Series A round. Well done!',
              outcomeType: 'success',
              isEnding: true,
            },
          },
        },
      },
      {
        id: 'level-7',
        number: 7,
        title: 'Video Analysis Challenge',
        description: 'Watch videos and answer related questions',
        type: 'video',
        difficulty: 'medium',
        points: 160,
        locked: false,
        completed: false,
        data: {
          title: 'Video Analysis Challenge',
          description: 'Watch carefully and answer the questions',
          questions: [
            {
              id: 'v1',
              type: 'watch-answer',
              mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              mediaType: 'video',
              question: 'What was the main topic discussed in the video?',
              answerType: 'multiple-choice',
              options: [
                'Product Development',
                'Marketing Strategy',
                'Team Building',
                'Customer Service',
              ],
              correctAnswer: 0,
              points: 50,
              allowReplay: true,
              maxReplays: 2,
            },
            {
              id: 'v2',
              type: 'audio-identify',
              mediaUrl: 'https://www.w3schools.com/html/horse.mp3',
              mediaType: 'audio',
              question: 'What sound did you hear?',
              answerType: 'text',
              correctAnswer: 'horse',
              points: 40,
              allowReplay: true,
              maxReplays: 3,
            },
            {
              id: 'v3',
              type: 'transcription',
              mediaUrl: 'https://www.w3schools.com/html/horse.mp3',
              mediaType: 'audio',
              question: 'Transcribe what you hear',
              answerType: 'transcription',
              correctAnswer: 'sample audio transcription',
              points: 70,
              allowReplay: true,
            },
          ],
        },
      },
      {
        id: 'level-8',
        number: 8,
        title: 'Team Challenge',
        description: 'Collaborate with your team to complete tasks',
        type: 'collaborative',
        difficulty: 'hard',
        points: 220,
        timeLimit: 900,
        locked: false,
        completed: false,
        data: {
          title: 'Team Challenge',
          description: 'Work together to achieve the goal',
          teamMembers: [
            { id: '1', name: 'Alex Chen', avatar: 'AC', role: 'member', joinedAt: '2024-01-15', online: true },
            { id: '2', name: 'Sarah Miller', avatar: 'SM', role: 'member', joinedAt: '2024-01-16', online: true },
            { id: '3', name: 'Mike Johnson', avatar: 'MJ', role: 'member', joinedAt: '2024-01-16', online: false },
          ],
          tasks: [
            {
              id: 'team-1',
              type: 'team-submission',
              title: 'Collaborative Essay',
              description: 'Write a team response to the following question',
              points: 100,
              data: {
                question: 'How would you improve online education using technology?',
              },
            },
            {
              id: 'team-2',
              type: 'peer-review',
              title: 'Review Submissions',
              description: 'Review and provide feedback on team members\' work',
              points: 60,
              data: {
                submissions: [
                  { id: 's1', author: 'Alex Chen', content: 'We should use AI to personalize learning paths for each student...' },
                  { id: 's2', author: 'Sarah Miller', content: 'Interactive video content with quizzes would help engagement...' },
                ],
              },
            },
            {
              id: 'team-3',
              type: 'debate',
              title: 'Team Debate',
              description: 'Present your argument on the given topic',
              points: 60,
              data: {
                topic: 'Should AI be used to grade student essays?',
              },
            },
          ],
          timeLimit: 900,
        },
      },
      {
        id: 'level-9',
        number: 9,
        title: 'Treasure Hunt',
        description: 'Follow the clues to solve the mystery',
        type: 'exploration',
        difficulty: 'medium',
        points: 190,
        locked: false,
        completed: false,
        challengeMode: true,
        challengeType: 'head-to-head',
        data: {
          title: 'Digital Treasure Hunt',
          description: 'Solve clues to progress through the hunt',
          allowHints: true,
          clues: [
            {
              id: 'clue-1',
              type: 'riddle',
              question: 'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?',
              answer: 'echo',
              points: 50,
              hint: 'Think about sound bouncing back',
            },
            {
              id: 'clue-2',
              type: 'code-decrypt',
              question: 'Decode this message: "Uryyb Jbeyq" (ROT13 cipher)',
              answer: 'hello world',
              points: 60,
              hint: 'ROT13 shifts each letter by 13 positions',
            },
            {
              id: 'clue-3',
              type: 'link-hunt',
              question: 'What year was the World Wide Web invented?',
              answer: '1989',
              points: 40,
              hint: 'It was invented by Tim Berners-Lee',
            },
            {
              id: 'clue-4',
              type: 'platform-search',
              question: 'How many total contests are available on this platform?',
              answer: '8',
              points: 40,
              hint: 'Check the contests list page',
            },
          ],
        },
      },
      {
        id: 'level-10',
        number: 10,
        title: 'Achievement Unlocked',
        description: 'Complete missions and unlock achievements',
        type: 'achievement',
        difficulty: 'easy',
        points: 300,
        locked: false,
        completed: false,
        data: {
          title: 'Achievement Master',
          description: 'Complete all missions to unlock achievements',
          targetXP: 500,
          missions: [
            {
              id: 'm1',
              title: 'Quick Learner',
              description: 'Complete your first mission',
              task: 'Click the Complete Mission button',
              xp: 50,
              completed: false,
            },
            {
              id: 'm2',
              title: 'Speed Demon',
              description: 'Complete a mission in under 30 seconds',
              task: 'Simulate completing this quickly',
              xp: 75,
              completed: false,
            },
            {
              id: 'm3',
              title: 'Perfectionist',
              description: 'Get a perfect score',
              task: 'Achieve 100% accuracy',
              xp: 100,
              completed: false,
            },
            {
              id: 'm4',
              title: 'Persistent',
              description: 'Complete 5 missions in a row',
              task: 'Keep the streak going',
              xp: 125,
              completed: false,
            },
            {
              id: 'm5',
              title: 'Master',
              description: 'Complete all missions',
              task: 'Finish everything',
              xp: 150,
              completed: false,
            },
          ],
          achievements: [
            {
              id: 'a1',
              title: 'First Steps',
              description: 'Complete your first mission',
              type: 'milestone',
              requirement: 'Complete 1 mission',
              xp: 25,
              icon: 'star',
              unlocked: false,
              maxProgress: 50,
              progress: 0,
            },
            {
              id: 'a2',
              title: 'Team Player',
              description: 'Help 3 team members',
              type: 'behavior-based',
              requirement: 'Complete 3 missions',
              xp: 50,
              icon: 'trophy',
              unlocked: false,
              maxProgress: 3,
              progress: 0,
            },
            {
              id: 'a3',
              title: 'On Fire!',
              description: 'Maintain a 5-mission streak',
              type: 'streak',
              requirement: '5 mission streak',
              xp: 75,
              icon: 'flame',
              unlocked: false,
              maxProgress: 5,
              progress: 0,
            },
            {
              id: 'a4',
              title: 'Speed Master',
              description: 'Complete missions quickly',
              type: 'skill-based',
              requirement: 'Fast completion',
              xp: 100,
              icon: 'zap',
              unlocked: false,
            },
          ],
        },
      },
      {
        id: 'level-11',
        number: 11,
        title: 'Brand Ambassador Challenge',
        description: 'Show your love for our brand and become an ambassador',
        type: 'brand-engagement',
        difficulty: 'easy',
        points: 140,
        locked: false,
        completed: false,
        data: {
          title: 'Brand Ambassador Challenge',
          description: 'Complete brand engagement tasks to earn rewards',
          companyName: selectedContest?.company || 'TechCorp',
          companyLogo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
          socialShareBonus: 50,
          tasks: [
            {
              id: 'brand-1',
              type: 'trivia',
              question: 'In what year was our company founded?',
              options: ['2015', '2018', '2020', '2022'],
              correctAnswer: 1,
              points: 30,
            },
            {
              id: 'brand-2',
              type: 'logo-quiz',
              question: 'Which product does this logo represent?',
              options: ['Product A', 'Product B', 'Product C', 'Product D'],
              correctAnswer: 2,
              points: 30,
              brandAsset: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=300&fit=crop',
            },
            {
              id: 'brand-3',
              type: 'slogan',
              question: 'Create a catchy slogan for our brand!',
              points: 40,
            },
            {
              id: 'brand-4',
              type: 'story-share',
              question: 'Share your experience with our products',
              points: 40,
            },
          ],
        },
      },
      {
        id: 'level-12',
        number: 12,
        title: 'Social Media Star',
        description: 'Spread the word and unlock viral bonuses',
        type: 'social-visibility',
        difficulty: 'medium',
        points: 180,
        locked: false,
        completed: false,
        data: {
          title: 'Social Media Star',
          description: 'Share on social media and tag your friends',
          companyName: selectedContest?.company || 'TechCorp',
          companyHandle: 'techcorp',
          viralBonus: 100,
          tasks: [
            {
              id: 'social-1',
              type: 'hashtag-post',
              title: 'Hashtag Challenge',
              description: 'Post using our branded hashtags',
              platform: 'instagram',
              hashtags: ['#TechCorp', '#InnovateDaily', '#TechLife'],
              points: 50,
            },
            {
              id: 'social-2',
              type: 'friend-tag',
              title: 'Tag Your Friends',
              description: 'Tag 3 friends who would love this',
              minTags: 3,
              points: 40,
            },
            {
              id: 'social-3',
              type: 'story-share',
              title: 'Story Time',
              description: 'Share on your Instagram story',
              platform: 'instagram',
              points: 40,
            },
            {
              id: 'social-4',
              type: 'referral',
              title: 'Invite Friends',
              description: 'Get your friends to join the contest',
              minReferrals: 3,
              points: 50,
            },
          ],
        },
      },
      {
        id: 'level-13',
        number: 13,
        title: 'Customer Journey',
        description: 'From discovery to purchase - unlock exclusive rewards',
        type: 'customer-conversion',
        difficulty: 'medium',
        points: 200,
        locked: false,
        completed: false,
        data: {
          title: 'Customer Journey',
          description: 'Experience our products and unlock amazing deals',
          companyName: selectedContest?.company || 'TechCorp',
          finalOffer: {
            type: 'Super Saver Deal',
            value: '40% OFF Your First Order',
            code: 'FIRST40',
          },
          tasks: [
            {
              id: 'conv-1',
              type: 'watch-demo',
              title: 'Product Discovery',
              description: 'Watch our flagship product demo',
              videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              points: 40,
              reward: {
                type: 'coupon',
                value: '10% Welcome Discount',
                code: 'WELCOME10',
              },
            },
            {
              id: 'conv-2',
              type: 'take-quiz',
              title: 'Product Knowledge',
              description: 'Test what you learned about our products',
              quizQuestions: [
                {
                  question: 'What is the main benefit of our product?',
                  options: ['Speed', 'Reliability', 'Innovation', 'All of the above'],
                  correctAnswer: 3,
                },
                {
                  question: 'Which feature makes us unique?',
                  options: ['AI Integration', 'Cloud Storage', 'Mobile App', 'Customer Support'],
                  correctAnswer: 0,
                },
              ],
              points: 50,
              reward: {
                type: 'coupon',
                value: 'Free Shipping',
                code: 'FREESHIP',
              },
            },
            {
              id: 'conv-3',
              type: 'trial-access',
              title: 'Try Premium',
              description: 'Get free access to premium features',
              points: 60,
              reward: {
                type: 'trial',
                value: '30-Day Premium Trial',
                code: 'TRIAL30',
              },
            },
            {
              id: 'conv-4',
              type: 'product-wishlist',
              title: 'Build Your Wishlist',
              description: 'Choose products you love',
              points: 50,
              reward: {
                type: 'discount',
                value: '15% OFF Wishlist Items',
                code: 'WISH15',
              },
            },
          ],
        },
      },
      {
        id: 'level-14',
        number: 14,
        title: 'VIP Loyalty Rewards',
        description: 'Complete loyalty missions to achieve VIP status',
        type: 'loyalty-quest',
        difficulty: 'hard',
        points: 250,
        locked: false,
        completed: false,
        data: {
          title: 'VIP Loyalty Rewards',
          description: 'Your journey to VIP membership starts here',
          companyName: selectedContest?.company || 'TechCorp',
          vipThreshold: 200,
          currentVipPoints: 0,
          milestones: [
            {
              id: 'loyalty-1',
              title: 'First Purchase',
              description: 'Upload proof of your first purchase',
              type: 'purchase-proof',
              requirement: 'Upload receipt',
              points: 50,
              vipPoints: 50,
              reward: '10% Next Purchase',
            },
            {
              id: 'loyalty-2',
              title: 'Usage Champion',
              description: 'Reach 30 days of active usage',
              type: 'usage-milestone',
              requirement: '30 days active',
              points: 60,
              vipPoints: 60,
            },
            {
              id: 'loyalty-3',
              title: 'Review Hero',
              description: 'Write a detailed product review',
              type: 'review-submit',
              requirement: 'Submit review',
              points: 50,
              vipPoints: 40,
              reward: '$5 Store Credit',
            },
            {
              id: 'loyalty-4',
              title: 'Brand Story',
              description: 'Share your success story with our product',
              type: 'journey-story',
              requirement: 'Share story',
              points: 40,
              vipPoints: 30,
            },
            {
              id: 'loyalty-5',
              title: 'Streak Master',
              description: 'Maintain a 7-day login streak',
              type: 'repeat-login',
              requirement: '7-day streak',
              points: 50,
              vipPoints: 20,
              reward: 'Exclusive Badge',
            },
          ],
        },
      },
    ];

    setContestLevels(sampleLevels);
  };

  const handlePlayContest = () => {
    setCurrentView('contestLevels');
  };

  const handleBackFromDetails = () => {
    setCurrentView('home');
  };

  const handleLevelComplete = (levelId: string, score: number, passed: boolean) => {
    setContestLevels(prevLevels =>
      prevLevels.map(level => {
        if (level.id === levelId) {
          return {
            ...level,
            completed: true,
            score: score,
          };
        }
        // Unlock next level if current passed
        if (passed && level.number === prevLevels.find(l => l.id === levelId)!.number + 1) {
          return { ...level, locked: false };
        }
        return level;
      })
    );
  };

  const handleBackFromLevels = () => {
    setCurrentView('contestDetails');
  };

  const handleNavigateToReward = (rewardType: string, rewardId: string) => {
    setSelectedRewardId(rewardId);

    switch (rewardType) {
      case 'product':
        setCurrentView('product');
        break;
      case 'coupon':
        setCurrentView('coupon');
        break;
      case 'giftcard':
        setCurrentView('giftcard');
        break;
      case 'badge':
        setCurrentView('badge');
        break;
      default:
        console.log('Unknown reward type:', rewardType);
    }
  };

  const handleBackFromReward = () => {
    setCurrentView('contestDetails');
  };

  const handleProductClick = (productId: string) => {
    setSelectedRewardId(productId);
    setCurrentView('product');
  };

  const handleBackFromProduct = () => {
    setCurrentView('productList');
  };

  const handleNavigateToSponsor = (sponsorId: string) => {
    console.log('Navigate to sponsor:', sponsorId);
    // TODO: Implement navigation to sponsor pages
  };

  const handleOrderClick = (orderId: string, type: string) => {
    setSelectedRewardId(orderId);
    switch (type) {
      case 'product':
        setCurrentView('product');
        break;
      case 'giftcard':
        setCurrentView('giftcard');
        break;
      case 'coupon':
        setCurrentView('coupon');
        break;
      case 'badge':
        setCurrentView('badge');
        break;
    }
  };

  const handlePlayerClick = (playerId: string) => {
    setSelectedPlayerId(playerId);
    setCurrentView('playerProfile');
  };

  const handleBackFromPlayerProfile = () => {
    setCurrentView('chat');
  };

  const handleMessageClick = (playerId: string) => {
    setSelectedPlayerId(playerId);
    setCurrentView('chat');
  };

  const handleCompanyClick = (companyId: string) => {
    setSelectedCompanyId(companyId);
    setCurrentView('companyDetails');
  };

  const handleViewAllCompanies = () => {
    setCurrentView('companiesList');
  };

  const handleCompanyStoreClick = (companyId: string) => {
    setSelectedCompanyId(companyId);
    setCurrentView('companyStore');
  };

  const handleBackFromCompanyDetails = () => {
    setCurrentView('companiesList');
  };

  const handleBackFromCompanyStore = () => {
    setCurrentView('companyDetails');
  };

  const handleModuleClick = (moduleId: string) => {
    setSelectedModuleId(moduleId);

    // Show advertisement before starting module
    const modules = [
      { id: 'module-1', title: 'Web Development Basics', sponsor: 'TechCorp' },
      { id: 'module-2', title: 'Data Science Fundamentals', sponsor: 'DataCo' },
      { id: 'module-3', title: 'Digital Marketing', sponsor: 'MarketPro' },
    ];
    const module = modules.find(m => m.id === moduleId);

    if (module) {
      const ad = advertisementTemplates.modulePromo(
        module.title,
        module.sponsor
      );
      setCurrentAd(ad);
      setShowAd(true);
    } else {
      setCurrentView('learningModule');
    }
  };

  const handleModuleAdAction = () => {
    setShowAd(false);
    setCurrentView('learningModule');
  };

  const handleAdAction = () => {
    setShowAd(false);
    setCurrentView('contestDetails');
  };

  const handleBackFromModule = () => {
    setCurrentView('home');
  };

  const handleViewAllContests = () => {
    setCurrentView('contestsList');
  };

  const handleViewAllModules = () => {
    setCurrentView('learningModulesList');
  };

  const renderHomeView = () => {
    const userCourses = getUserCourses();

    // Always show government schemes modules for all users
    const govtSchemes = coursesData.courses["Women Safety & Empowerment"] || [];

    return (
      <div className="pb-20">
        {/* Recommended Courses */}
        <div className="mb-6">
          <div className="px-4 mb-3">
            <h2>Recommended Courses for You</h2>
            {user && user.skills && (
              <p className="text-sm text-muted-foreground mt-1">
                Based on your skills: {user.skills.join(', ')}
              </p>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
            {userCourses.length > 0 ? (
              userCourses.slice(0, 6).map((course, index) => (
                <div key={index} className="flex-shrink-0 w-64">
                  <ContestCard
                    title={course.title}
                    subtitle={course.subtitle}
                    imageUrl={course.imageUrl}
                    available={course.available}
                    reward={course.reward}
                    participants={course.participants}
                    difficulty={course.difficulty}
                    sponsored={false}
                    participantAvatars={[]}
                    onClick={() => handleContestClick(course)}
                  />
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-muted-foreground">
                <p>No courses available. Please select skills during signup to see personalized courses.</p>
              </div>
            )}
          </div>
        </div>

        {/* Government Schemes Section - always visible */}
        <div className="mb-6">
          <div className="px-4 mb-3">
            <h2 className="text-blue-700">Women Safety & Empowerment Schemes</h2>
            <p className="text-sm text-muted-foreground mt-1">Government initiatives for women safety, empowerment, health, and education. Available to all users.</p>
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
            {govtSchemes.map((scheme, index) => (
              <div key={scheme.id} className="flex-shrink-0 w-64">
                <ContestCard
                  title={scheme.title}
                  subtitle={scheme.description}
                  imageUrl={scheme.imageUrl}
                  available={scheme.duration + (scheme.modules ? ` • ${scheme.modules} modules` : '')}
                  reward={scheme.level + ' Level'}
                  participants={Math.floor(Math.random() * 5000) + 500}
                  difficulty={scheme.level}
                  sponsored={false}
                  participantAvatars={[]}
                  onClick={() => handleContestClick(scheme)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Learning Modules */}
        <div className="mb-6">
          <div className="px-4 mb-3">
            <div className="flex items-center justify-between">
              <h2>Learning Modules</h2>
              <button
                className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors"
                onClick={handleViewAllModules}
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
            {learningModules.slice(0, 3).map((module) => (
              <div key={module.id} className="flex-shrink-0 w-80">
                <LearningModuleCard
                  id={module.id}
                  title={module.title}
                  description={module.description}
                  thumbnail={module.thumbnail}
                  category={module.category}
                  difficulty={module.difficulty}
                  status={module.status}
                  progress={module.progress}
                  totalTopics={module.totalTopics}
                  completedTopics={module.completedTopics}
                  estimatedTime={module.estimatedTime}
                  enrolledCount={module.enrolledCount}
                  rating={module.rating}
                  topics={module.topics}
                  friends={module.friends}
                  onClick={handleModuleClick}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Featured Company */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2>Featured Company</h2>
            <button
              className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors"
              onClick={handleViewAllCompanies}
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                id={company.id}
                name={company.name}
                logoUrl={company.logoUrl}
                onClick={handleCompanyClick}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderTicketsView = () => (
    <div className="pb-20 px-4 pt-4">
      <h2 className="mb-4">My Tickets</h2>

      <div className="space-y-4">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Available Balance</p>
              <h1 className="text-3xl">350</h1>
              <p className="text-sm opacity-90">Tickets</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🎫</span>
            </div>
          </div>
          <Button className="w-full bg-white text-orange-600 hover:bg-gray-100">
            Purchase More Tickets
          </Button>
        </div>

        <div className="space-y-3">
          <h3>Recent Transactions</h3>
          {[
            { title: 'Contest Entry', amount: -10, date: 'Today, 2:30 PM' },
            { title: 'Weekly Bonus', amount: 50, date: 'Yesterday, 9:00 AM' },
            { title: 'Contest Prize', amount: 150, date: '2 days ago' },
            { title: 'Contest Entry', amount: -5, date: '3 days ago' },
          ].map((transaction, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-white rounded-lg border border-border"
            >
              <div>
                <p>{transaction.title}</p>
                <p className="text-sm text-muted-foreground">{transaction.date}</p>
              </div>
              <p
                className={
                  transaction.amount > 0
                    ? 'text-green-600'
                    : 'text-orange-600'
                }
              >
                {transaction.amount > 0 ? '+' : ''}
                {transaction.amount} tickets
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    // Reset to home view when changing tabs
    if (tab === 'shop') {
      setCurrentView('productList');
    } else if (tab === 'gameroll') {
      setCurrentView('gameRoll');
    } else if (tab === 'profile' || tab === 'home' || tab === 'contests' || tab === 'tickets') {
      setCurrentView('home');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeView();
      case 'contests':
        return renderHomeView();
      case 'tickets':
        return renderTicketsView();
      case 'profile':
        return (
          <ProfileView
            user={user}
            onOrderHistoryClick={() => setCurrentView('orderHistory')}
            onMessagesClick={() => setCurrentView('chat')}
            onLogout={handleLogout}
          />
        );
      default:
        return renderHomeView();
    }
  };

  // Show login page if not logged in
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Show appropriate view based on currentView
  if (currentView === 'contestDetails' && selectedContest) {
    return (
      <>
        <ContestDetailsPage
          contest={selectedContest}
          onBack={handleBackFromDetails}
          onNavigateToReward={handleNavigateToReward}
          onNavigateToSponsor={handleNavigateToSponsor}
          onCompanyClick={handleCompanyClick}
          onPlayContest={handlePlayContest}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'productList') {
    return (
      <>
        <ProductListPage onProductClick={handleProductClick} />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'product') {
    return (
      <>
        <ProductDetailsPage
          productId={selectedRewardId}
          onBack={handleBackFromProduct}
          onBrandClick={handleCompanyClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'coupon') {
    return (
      <>
        <CouponDetailsPage
          couponId={selectedRewardId}
          onBack={handleBackFromReward}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'giftcard') {
    return (
      <>
        <GiftCardDetailsPage
          giftCardId={selectedRewardId}
          onBack={handleBackFromReward}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'badge') {
    return (
      <>
        <BadgeDetailsPage
          badgeId={selectedRewardId}
          onBack={handleBackFromReward}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'orderHistory') {
    return (
      <>
        <OrderHistoryPage onOrderClick={handleOrderClick} />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'chat') {
    return (
      <>
        <ChatPage
          onBack={() => setCurrentView('home')}
          onUserClick={handlePlayerClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'playerProfile') {
    return (
      <>
        <PlayerProfilePage
          playerId={selectedPlayerId}
          onBack={handleBackFromPlayerProfile}
          onMessageClick={handleMessageClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'companiesList') {
    return (
      <>
        <CompaniesListPage
          onBack={() => setCurrentView('home')}
          onCompanyClick={handleCompanyClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'companyDetails') {
    return (
      <>
        <CompanyDetailsPage
          companyId={selectedCompanyId}
          onBack={handleBackFromCompanyDetails}
          onStoreClick={handleCompanyStoreClick}
          onContestClick={(contestId) => {
            // Find contest and navigate
            const contest = contests.find(c => c.title.includes(contestId));
            if (contest) {
              setSelectedContest(contest);
              setCurrentView('contestDetails');
            }
          }}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'companyStore') {
    return (
      <>
        <CompanyStorePage
          companyId={selectedCompanyId}
          onBack={handleBackFromCompanyStore}
          onProductClick={handleProductClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'learningModule') {
    return (
      <>
        <LearningModuleDetailsPage
          moduleId={selectedModuleId}
          onBack={handleBackFromModule}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'contestsList') {
    return (
      <>
        <ContestsListPage
          contests={contests}
          onBack={() => setCurrentView('home')}
          onContestClick={handleContestClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'learningModulesList') {
    return (
      <>
        <LearningModulesListPage
          modules={learningModules}
          onBack={() => setCurrentView('home')}
          onModuleClick={handleModuleClick}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  if (currentView === 'gameRoll') {
    const userQuestions = getUserQuizQuestions();
    return (
      <GameRollPage
        userQuestions={userQuestions}
        onClose={() => {
          setCurrentView('home');
          setActiveTab('home');
        }}
      />
    );
  }

  if (currentView === 'contestLevels' && selectedContest) {
    return (
      <>
        <ContestLevelPage
          contestTitle={selectedContest.title}
          levels={contestLevels}
          onBack={handleBackFromLevels}
          onLevelComplete={handleLevelComplete}
        />
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header
        onSearchClick={() => setSearchOpen(true)}
        onNotificationClick={() => setNotificationOpen(true)}
        onChatClick={() => setChatbotOpen(true)}
      />
      <main>{renderContent()}</main>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      <SearchSheet open={searchOpen} onOpenChange={setSearchOpen} />
      <NotificationSheet open={notificationOpen} onOpenChange={setNotificationOpen} />
      <AIChatbot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />

      {/* Advertisement Modal */}
      {showAd && currentAd && (
        <ContestAdvertisement
          ad={currentAd}
          onClose={() => setShowAd(false)}
          onAction={() => {
            if (currentAd.type === 'module') {
              handleModuleAdAction();
            } else if (currentAd.type === 'contest') {
              handleAdAction();
            } else {
              setShowAd(false);
            }
          }}
        />
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
