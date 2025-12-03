import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

interface FlashCardGameProps {
  cards: Array<{
    question: string;
    answer: string;
    category: string;
  }>;
  onComplete?: () => void;
}

export function FlashCardGame({ cards, onComplete }: FlashCardGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + 1) / cards.length) * 100;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else if (onComplete) {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="h-full flex flex-col p-6 bg-gradient-to-br from-purple-500 to-pink-600">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white">Flash Cards</h3>
          <Badge className="bg-white/20 text-white border-0">
            {currentCard.category}
          </Badge>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/80 text-sm mt-2">
          Card {currentIndex + 1} of {cards.length}
        </p>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <motion.div
          className="relative w-full max-w-md aspect-[3/4] cursor-pointer"
          onClick={handleFlip}
          style={{ perspective: 1000 }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front of card */}
            <div
              className="absolute inset-0 bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <p className="text-sm text-muted-foreground mb-4">Question</p>
              <p className="text-center text-2xl">{currentCard.question}</p>
              <p className="text-sm text-muted-foreground mt-8">Tap to reveal</p>
            </div>

            {/* Back of card */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center text-white"
              style={{ 
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <p className="text-sm opacity-90 mb-4">Answer</p>
              <p className="text-center text-2xl">{currentCard.answer}</p>
              <p className="text-sm opacity-90 mt-8">Tap to flip back</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <Button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            variant="outline"
            className="flex-1 bg-white/20 border-white/30 text-white hover:bg-white/30 disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 bg-white text-purple-600 hover:bg-white/90"
          >
            {currentIndex === cards.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <Button
          onClick={handleReset}
          variant="outline"
          className="w-full bg-white/20 border-white/30 text-white hover:bg-white/30"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Start Over
        </Button>
      </div>
    </div>
  );
}
