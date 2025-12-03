import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { FlashCardGame } from './games/FlashCardGame';
import { TrueFalseQuiz } from './games/TrueFalseQuiz';
import { MultipleChoiceQuiz } from './games/MultipleChoiceQuiz';
import { Badge } from './ui/badge';
import { ChevronUp, ChevronDown, X } from 'lucide-react';

interface GameRollPageProps {
  onClose?: () => void;
  userQuestions?: any[];
}

export function GameRollPage({ onClose, userQuestions = [] }: GameRollPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Convert user questions to game format
  const userGames = userQuestions.length > 0 ? [{
    id: 'user-quiz',
    type: 'multiple',
    title: 'Your Personalized Quiz',
    data: {
      questions: userQuestions.map((q: any) => ({
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        category: q.skill,
        explanation: q.explanation,
      })),
    },
  }] : [];

  // Game data - use user games if available, otherwise use default games
  const defaultGames = [
    {
      id: 'flash-1',
      type: 'flashcard',
      title: 'JavaScript Fundamentals',
      data: {
        cards: [
          {
            question: 'What is a closure in JavaScript?',
            answer: 'A function that has access to variables in its outer scope, even after the outer function has returned.',
            category: 'JavaScript',
          },
          {
            question: 'What is hoisting?',
            answer: 'JavaScript\'s behavior of moving declarations to the top of their scope before code execution.',
            category: 'JavaScript',
          },
          {
            question: 'What is the difference between let and var?',
            answer: 'let is block-scoped and not hoisted, while var is function-scoped and hoisted.',
            category: 'JavaScript',
          },
          {
            question: 'What is the event loop?',
            answer: 'A mechanism that allows JavaScript to perform non-blocking operations by offloading operations to the system kernel.',
            category: 'JavaScript',
          },
          {
            question: 'What is a Promise?',
            answer: 'An object representing the eventual completion or failure of an asynchronous operation.',
            category: 'JavaScript',
          },
        ],
      },
    },
    {
      id: 'true-false-1',
      type: 'truefalse',
      title: 'General Knowledge Quiz',
      data: {
        questions: [
          {
            question: 'The Great Wall of China is visible from space with the naked eye.',
            answer: false,
            category: 'History',
            explanation: 'This is a common myth. The Great Wall is not visible from space with the naked eye.',
          },
          {
            question: 'Bats are blind.',
            answer: false,
            category: 'Science',
            explanation: 'Bats can see, though they rely heavily on echolocation for navigation.',
          },
          {
            question: 'The capital of Australia is Sydney.',
            answer: false,
            category: 'Geography',
            explanation: 'The capital of Australia is Canberra, not Sydney.',
          },
          {
            question: 'Humans use only 10% of their brains.',
            answer: false,
            category: 'Science',
            explanation: 'This is a myth. Humans use virtually all parts of their brain.',
          },
          {
            question: 'Lightning never strikes the same place twice.',
            answer: false,
            category: 'Science',
            explanation: 'Lightning can and often does strike the same place multiple times.',
          },
        ],
      },
    },
    {
      id: 'multiple-1',
      type: 'multiple',
      title: 'Science Trivia',
      data: {
        questions: [
          {
            question: 'What is the largest planet in our solar system?',
            options: ['Mars', 'Saturn', 'Jupiter', 'Neptune'],
            correctAnswer: 2,
            category: 'Astronomy',
            explanation: 'Jupiter is the largest planet, with a mass more than 300 times that of Earth.',
          },
          {
            question: 'What is the chemical symbol for gold?',
            options: ['Go', 'Au', 'Gd', 'Ag'],
            correctAnswer: 1,
            category: 'Chemistry',
            explanation: 'Au comes from the Latin word "aurum" meaning gold.',
          },
          {
            question: 'How many bones does an adult human have?',
            options: ['186', '206', '226', '246'],
            correctAnswer: 1,
            category: 'Biology',
            explanation: 'An adult human skeleton has 206 bones.',
          },
          {
            question: 'What is the speed of light?',
            options: ['299,792 km/s', '199,792 km/s', '399,792 km/s', '99,792 km/s'],
            correctAnswer: 0,
            category: 'Physics',
            explanation: 'Light travels at approximately 299,792 kilometers per second in a vacuum.',
          },
        ],
      },
    },
    {
      id: 'flash-2',
      type: 'flashcard',
      title: 'React Concepts',
      data: {
        cards: [
          {
            question: 'What is JSX?',
            answer: 'JavaScript XML - a syntax extension that allows writing HTML-like code in JavaScript.',
            category: 'React',
          },
          {
            question: 'What are React Hooks?',
            answer: 'Functions that let you use state and other React features in functional components.',
            category: 'React',
          },
          {
            question: 'What is the Virtual DOM?',
            answer: 'A lightweight copy of the actual DOM that React uses to optimize rendering performance.',
            category: 'React',
          },
          {
            question: 'What is prop drilling?',
            answer: 'Passing props through multiple levels of components to reach a deeply nested component.',
            category: 'React',
          },
        ],
      },
    },
    {
      id: 'true-false-2',
      type: 'truefalse',
      title: 'Tech Facts',
      data: {
        questions: [
          {
            question: 'HTML stands for HyperText Markup Language.',
            answer: true,
            category: 'Web Development',
            explanation: 'HTML indeed stands for HyperText Markup Language.',
          },
          {
            question: 'Python was named after the snake.',
            answer: false,
            category: 'Programming',
            explanation: 'Python was named after the British comedy series "Monty Python\'s Flying Circus".',
          },
          {
            question: 'CSS can be used to create animations.',
            answer: true,
            category: 'Web Development',
            explanation: 'CSS has powerful animation capabilities through keyframes and transitions.',
          },
          {
            question: 'JavaScript and Java are the same language.',
            answer: false,
            category: 'Programming',
            explanation: 'JavaScript and Java are completely different programming languages.',
          },
        ],
      },
    },
  ];

  const games = userGames.length > 0 ? [...userGames, ...defaultGames] : defaultGames;

  const y = useMotionValue(0);
  const totalGames = games.length;

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const threshold = 100;

    if (info.offset.y < -threshold && currentIndex < totalGames - 1) {
      // Swipe up - next game
      setCurrentIndex(currentIndex + 1);
    } else if (info.offset.y > threshold && currentIndex > 0) {
      // Swipe down - previous game
      setCurrentIndex(currentIndex - 1);
    }
  };

  const renderGame = (game: typeof games[0]) => {
    switch (game.type) {
      case 'flashcard':
        return <FlashCardGame cards={game.data.cards} />;
      case 'truefalse':
        return <TrueFalseQuiz questions={game.data.questions} />;
      case 'multiple':
        return <MultipleChoiceQuiz questions={game.data.questions} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Game Counter */}
      <div className="absolute top-4 left-4 z-50 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
        {currentIndex + 1} / {totalGames}
      </div>

      {/* Swipe Indicators */}
      {currentIndex > 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: isDragging ? 0.5 : 0, y: isDragging ? -40 : -20 }}
            className="flex flex-col items-center text-white mb-8"
          >
            <ChevronUp className="w-8 h-8" />
            <p className="text-sm">Swipe up for next</p>
          </motion.div>
        </div>
      )}

      {currentIndex < totalGames - 1 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 z-40 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isDragging ? 0.5 : 0, y: isDragging ? 40 : 20 }}
            className="flex flex-col items-center text-white mt-8"
          >
            <p className="text-sm">Swipe down for previous</p>
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </div>
      )}

      {/* Games Container */}
      <div ref={containerRef} className="h-full">
        {games.map((game, index) => {
          const distance = index - currentIndex;
          const isVisible = Math.abs(distance) <= 1;

          if (!isVisible) return null;

          return (
            <motion.div
              key={game.id}
              className="absolute inset-0"
              initial={false}
              animate={{
                y: `${distance * 100}%`,
                scale: distance === 0 ? 1 : 0.9,
                opacity: distance === 0 ? 1 : 0.3,
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
              drag={distance === 0 ? 'y' : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.1}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              style={{ y: distance === 0 ? y : 0 }}
            >
              {/* Game Title Overlay */}
              <div className="absolute top-20 left-0 right-0 z-10 px-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-full py-2 px-4 inline-block">
                  <p className="text-white text-sm">{game.title}</p>
                </div>
              </div>

              {/* Game Content */}
              <div className="h-full">
                {renderGame(game)}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        {games.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                ? 'bg-white w-6'
                : 'bg-white/40'
              }`}
          />
        ))}
      </div>
    </div>
  );
}
