import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Play, Pause, Volume2, VolumeX, Trophy, Video, Headphones } from 'lucide-react';

interface MediaQuestion {
  id: string;
  type: 'watch-answer' | 'audio-identify' | 'transcription';
  mediaUrl: string;
  mediaType: 'video' | 'audio';
  question: string;
  answerType: 'multiple-choice' | 'text' | 'transcription';
  options?: string[];
  correctAnswer: any;
  points: number;
  allowReplay: boolean;
  maxReplays?: number;
}

interface VideoAudioLevelProps {
  levelData: {
    title: string;
    description: string;
    questions: MediaQuestion[];
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function VideoAudioLevel({ levelData, onComplete, onExit }: VideoAudioLevelProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [replaysUsed, setReplaysUsed] = useState<Record<string, number>>({});
  const [currentAnswer, setCurrentAnswer] = useState<any>(null);
  const [answered, setAnswered] = useState(false);

  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement>(null);

  const currentQuestion = levelData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / levelData.questions.length) * 100;
  const totalPoints = levelData.questions.reduce((sum, q) => sum + q.points, 0);
  const replays = replaysUsed[currentQuestion.id] || 0;

  const togglePlayPause = async () => {
    if (mediaRef.current) {
      if (isPlaying) {
        mediaRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await mediaRef.current.play();
          setIsPlaying(true);
          if (replays > 0) {
            setReplaysUsed({ ...replaysUsed, [currentQuestion.id]: replays + 1 });
          }
        } catch (error) {
          // Handle play interruption gracefully
          console.log('Playback interrupted:', error);
          setIsPlaying(false);
        }
      }
    }
  };

  const toggleMute = () => {
    if (mediaRef.current) {
      mediaRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleAnswer = (answer: any) => {
    if (answered) return;

    setCurrentAnswer(answer);
    setAnswered(true);
    setAnswers({ ...answers, [currentQuestion.id]: answer });

    const isCorrect = 
      currentQuestion.answerType === 'multiple-choice'
        ? answer === currentQuestion.correctAnswer
        : answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim();

    if (isCorrect) {
      const replayPenalty = Math.max(0, 1 - (replays * 0.1));
      setScore(score + Math.floor(currentQuestion.points * replayPenalty));
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < levelData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer(null);
      setAnswered(false);
      setIsPlaying(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  useEffect(() => {
    // Reset media when question changes
    const resetMedia = async () => {
      if (mediaRef.current) {
        try {
          // Pause the media first
          mediaRef.current.pause();
          // Then reset the time
          mediaRef.current.currentTime = 0;
          setIsPlaying(false);
        } catch (error) {
          // Ignore errors during cleanup
          console.log('Media reset interrupted:', error);
        }
      }
    };
    
    resetMedia();
  }, [currentQuestionIndex]);

  const renderAnswerInput = () => {
    switch (currentQuestion.answerType) {
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, index) => {
              const isSelected = currentAnswer === index;
              const isCorrect = currentQuestion.correctAnswer === index;
              
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: answered ? 1 : 1.02 }}
                  whileTap={{ scale: answered ? 1 : 0.98 }}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    answered && isSelected
                      ? isCorrect
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'bg-red-600 border-red-600 text-white'
                      : answered && isCorrect
                      ? 'bg-green-50 border-green-600 text-green-700'
                      : 'bg-gray-50 border-gray-200 hover:border-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      answered && isSelected
                        ? 'bg-white/20'
                        : answered && isCorrect
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        );

      case 'text':
        return (
          <div className="space-y-3">
            <Input
              type="text"
              value={currentAnswer || ''}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer..."
              disabled={answered}
              className="text-lg"
            />
            {!answered && (
              <Button 
                onClick={() => handleAnswer(currentAnswer)}
                disabled={!currentAnswer?.trim()}
                className="w-full"
              >
                Submit Answer
              </Button>
            )}
          </div>
        );

      case 'transcription':
        return (
          <div className="space-y-3">
            <Textarea
              value={currentAnswer || ''}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type what you hear..."
              disabled={answered}
              rows={4}
              className="resize-none"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{(currentAnswer || '').length} characters</span>
            </div>
            {!answered && (
              <Button 
                onClick={() => handleAnswer(currentAnswer)}
                disabled={!currentAnswer?.trim()}
                className="w-full"
              >
                Submit Transcription
              </Button>
            )}
          </div>
        );
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;

    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            passed ? 'bg-green-100' : 'bg-orange-100'
          }`}>
            <Trophy className={`w-10 h-10 ${passed ? 'text-green-600' : 'text-orange-600'}`} />
          </div>
          <h2 className="mb-2">Level Complete!</h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-6">
            {score} / {totalPoints} points
          </p>
          <Button onClick={onExit} className="w-full">
            {passed ? 'Continue' : 'Try Again'}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              {currentQuestion.mediaType === 'video' ? (
                <Video className="w-5 h-5 text-pink-600" />
              ) : (
                <Headphones className="w-5 h-5 text-pink-600" />
              )}
            </div>
            <div>
              <h3>{levelData.title}</h3>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {levelData.questions.length}
              </p>
            </div>
          </div>
          <Badge variant="outline">{currentQuestion.points} pts</Badge>
        </div>
        <Progress value={progress} className="h-1" />
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-muted-foreground">Score: {score}/{totalPoints}</p>
          {currentQuestion.maxReplays && (
            <p className="text-xs text-muted-foreground">
              Replays: {replays}/{currentQuestion.maxReplays}
            </p>
          )}
        </div>
      </div>

      {/* Media Player */}
      <div className="p-6">
        <div className="mb-6">
          <div className="bg-gray-900 rounded-2xl overflow-hidden mb-4">
            {currentQuestion.mediaType === 'video' ? (
              <video
                ref={mediaRef as React.RefObject<HTMLVideoElement>}
                src={currentQuestion.mediaUrl}
                className="w-full aspect-video"
                onEnded={() => setIsPlaying(false)}
              />
            ) : (
              <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-pink-600 to-purple-700">
                <Headphones className="w-20 h-20 text-white/50" />
                <audio
                  ref={mediaRef as React.RefObject<HTMLAudioElement>}
                  src={currentQuestion.mediaUrl}
                  onEnded={() => setIsPlaying(false)}
                />
              </div>
            )}

            {/* Media Controls */}
            <div className="bg-gray-800 p-4">
              <div className="flex items-center justify-between">
                <Button
                  onClick={togglePlayPause}
                  disabled={
                    currentQuestion.maxReplays !== undefined && 
                    replays >= currentQuestion.maxReplays && 
                    !isPlaying
                  }
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </Button>

                <Button
                  onClick={toggleMute}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          {currentQuestion.maxReplays && replays >= currentQuestion.maxReplays && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-orange-900">
                ⚠️ Maximum replays reached. Each replay reduces points by 10%.
              </p>
            </div>
          )}

          <p className="text-xl mb-6">{currentQuestion.question}</p>
        </div>

        {renderAnswerInput()}

        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Button onClick={handleNext} className="w-full" size="lg">
              {currentQuestionIndex === levelData.questions.length - 1 ? 'Finish Level' : 'Next Question'}
            </Button>
          </motion.div>
        )}
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Exit Level
        </Button>
      </div>
    </div>
  );
}
