import { useState, useEffect } from 'react';
import { motion, Reorder } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Puzzle, Trophy, Clock, Lightbulb } from 'lucide-react';

interface PuzzleTask {
  id: string;
  type: 'drag-drop' | 'sudoku' | 'crossword' | 'pattern' | 'logic-grid';
  question: string;
  data: any;
  correctAnswer: any;
  points: number;
  hint?: string;
}

interface PuzzleLevelProps {
  levelData: {
    title: string;
    description: string;
    tasks: PuzzleTask[];
    timeLimit?: number;
    allowHints: boolean;
  };
  onComplete: (score: number, passed: boolean) => void;
  onExit: () => void;
}

export function PuzzleLevel({ levelData, onComplete, onExit }: PuzzleLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(levelData.timeLimit || 0);
  const [showResult, setShowResult] = useState(false);
  const [hintsUsed, setHintsUsed] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const progress = ((currentTaskIndex + 1) / levelData.tasks.length) * 100;
  const totalPoints = levelData.tasks.reduce((sum, t) => sum + t.points, 0);

  useEffect(() => {
    if (!levelData.timeLimit || showResult) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [levelData.timeLimit, showResult]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleUseHint = () => {
    setShowHint(true);
    setHintsUsed([...hintsUsed, currentTask.id]);
  };

  const handleSubmitAnswer = (answer: any) => {
    setAnswers({ ...answers, [currentTask.id]: answer });

    const isCorrect = JSON.stringify(answer) === JSON.stringify(currentTask.correctAnswer);
    if (isCorrect) {
      const hintPenalty = hintsUsed.includes(currentTask.id) ? 0.5 : 1;
      setScore(score + Math.floor(currentTask.points * hintPenalty));
    }

    setTimeout(() => {
      if (currentTaskIndex < levelData.tasks.length - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setShowHint(false);
      } else {
        handleFinish();
      }
    }, 1500);
  };

  const handleFinish = () => {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;
    setShowResult(true);
    onComplete(finalScore, passed);
  };

  const renderPuzzle = () => {
    switch (currentTask.type) {
      case 'drag-drop':
        return <DragDropPuzzle task={currentTask} onSubmit={handleSubmitAnswer} />;
      case 'pattern':
        return <PatternRecognition task={currentTask} onSubmit={handleSubmitAnswer} />;
      case 'logic-grid':
        return <LogicGrid task={currentTask} onSubmit={handleSubmitAnswer} />;
      default:
        return (
          <div className="text-center text-muted-foreground">
            This puzzle type is coming soon!
          </div>
        );
    }
  };

  if (showResult) {
    const finalScore = (score / totalPoints) * 100;
    const passed = finalScore >= 60;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center p-6">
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
          <h2 className="mb-2">{passed ? 'Puzzle Solved! 🧩' : 'Keep Trying!'}</h2>
          <p className="text-4xl mb-2">{finalScore.toFixed(0)}%</p>
          <p className="text-muted-foreground mb-2">
            {score} / {totalPoints} points
          </p>
          {hintsUsed.length > 0 && (
            <p className="text-sm text-orange-600 mb-6">
              {hintsUsed.length} hint{hintsUsed.length > 1 ? 's' : ''} used (-50% points per hint)
            </p>
          )}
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
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Puzzle className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3>{levelData.title}</h3>
              <p className="text-sm text-muted-foreground">
                Puzzle {currentTaskIndex + 1} of {levelData.tasks.length}
              </p>
            </div>
          </div>
          {levelData.timeLimit && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${
              timeRemaining < 60 ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-foreground'
            }`}>
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatTime(timeRemaining)}</span>
            </div>
          )}
        </div>
        <Progress value={progress} className="h-1" />
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-muted-foreground">Score: {score}/{totalPoints}</p>
          <Badge variant="outline">{currentTask.points} pts</Badge>
        </div>
      </div>

      {/* Puzzle */}
      <div className="p-6">
        <div className="mb-6">
          <p className="text-xl mb-4">{currentTask.question}</p>
          
          {showHint && currentTask.hint && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4"
            >
              <div className="flex gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm mb-1 text-yellow-900">Hint:</p>
                  <p className="text-sm text-yellow-800">{currentTask.hint}</p>
                  <p className="text-xs text-yellow-700 mt-2">⚠️ Using hints reduces points by 50%</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {renderPuzzle()}

        {levelData.allowHints && !showHint && currentTask.hint && !answers[currentTask.id] && (
          <div className="mt-6">
            <Button
              onClick={handleUseHint}
              variant="outline"
              className="w-full"
              disabled={hintsUsed.includes(currentTask.id)}
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Show Hint (-50% points)
            </Button>
          </div>
        )}
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Exit Puzzle
        </Button>
      </div>
    </div>
  );
}

// Drag & Drop Puzzle Component
function DragDropPuzzle({ task, onSubmit }: { task: PuzzleTask; onSubmit: (answer: any) => void }) {
  const [items, setItems] = useState(task.data.items || []);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmit(items.map((item: any) => item.id));
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-purple-900">
          {task.data.instruction || 'Arrange the items in the correct order by dragging'}
        </p>
      </div>

      <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-3">
        {items.map((item: any) => (
          <Reorder.Item key={item.id} value={item}>
            <div className="bg-white border-2 border-gray-200 rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-purple-600 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                  ⋮⋮
                </div>
                <span>{item.text}</span>
              </div>
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      <Button onClick={handleSubmit} disabled={submitted} className="w-full mt-6">
        Submit Order
      </Button>
    </div>
  );
}

// Pattern Recognition Component
function PatternRecognition({ task, onSubmit }: { task: PuzzleTask; onSubmit: (answer: any) => void }) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    setSelectedAnswer(index);
    setTimeout(() => onSubmit(index), 500);
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-purple-900">
          Identify the pattern and select the correct answer
        </p>
      </div>

      {/* Pattern Display */}
      <div className="bg-gray-50 rounded-xl p-6 mb-4">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {task.data.pattern.map((item: any, index: number) => (
            <div key={index} className="w-16 h-16 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center text-2xl">
              {item}
            </div>
          ))}
          <div className="w-16 h-16 bg-purple-100 border-2 border-purple-400 border-dashed rounded-lg flex items-center justify-center text-2xl">
            ?
          </div>
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {task.data.options.map((option: any, index: number) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(index)}
            disabled={selectedAnswer !== null}
            className={`p-6 rounded-xl border-2 transition-all ${
              selectedAnswer === index
                ? 'bg-purple-600 border-purple-600 text-white'
                : 'bg-white border-gray-200 hover:border-purple-600'
            }`}
          >
            <div className="text-2xl text-center">{option}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Logic Grid Component
function LogicGrid({ task, onSubmit }: { task: PuzzleTask; onSubmit: (answer: any) => void }) {
  const [grid, setGrid] = useState(task.data.initialGrid || []);
  const [selectedCell, setSelectedCell] = useState<{row: number; col: number} | null>(null);

  const handleCellClick = (row: number, col: number) => {
    if (task.data.editableCells?.some((cell: any) => cell.row === row && cell.col === col)) {
      setSelectedCell({ row, col });
    }
  };

  const handleValueSelect = (value: any) => {
    if (!selectedCell) return;
    
    const newGrid = grid.map((row: any[], rowIndex: number) =>
      row.map((cell: any, colIndex: number) =>
        rowIndex === selectedCell.row && colIndex === selectedCell.col ? value : cell
      )
    );
    
    setGrid(newGrid);
    setSelectedCell(null);
  };

  const handleSubmit = () => {
    onSubmit(grid);
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-purple-900">
          {task.data.instruction || 'Fill in the grid following the logic rules'}
        </p>
      </div>

      {/* Grid */}
      <div className="bg-gray-50 rounded-xl p-4 overflow-x-auto">
        <div className="inline-block min-w-full">
          {grid.map((row: any[], rowIndex: number) => (
            <div key={rowIndex} className="flex">
              {row.map((cell: any, colIndex: number) => {
                const isEditable = task.data.editableCells?.some(
                  (c: any) => c.row === rowIndex && c.col === colIndex
                );
                const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
                
                return (
                  <button
                    key={colIndex}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    className={`w-12 h-12 border border-gray-300 flex items-center justify-center ${
                      isEditable 
                        ? isSelected
                          ? 'bg-purple-200 cursor-pointer'
                          : 'bg-white cursor-pointer hover:bg-purple-50'
                        : 'bg-gray-200 cursor-not-allowed'
                    }`}
                  >
                    {cell}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Value Selector */}
      {selectedCell && (
        <div className="flex gap-2 flex-wrap">
          {task.data.possibleValues.map((value: any, index: number) => (
            <Button
              key={index}
              onClick={() => handleValueSelect(value)}
              variant="outline"
              size="sm"
            >
              {value}
            </Button>
          ))}
        </div>
      )}

      <Button onClick={handleSubmit} className="w-full mt-6">
        Submit Solution
      </Button>
    </div>
  );
}
