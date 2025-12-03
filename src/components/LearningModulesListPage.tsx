import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { LearningModuleCard } from './LearningModuleCard';
import { ArrowLeft, Search, SlidersHorizontal, BookOpen } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface LearningModulesListPageProps {
  modules: any[];
  onBack: () => void;
  onModuleClick: (moduleId: string) => void;
}

export function LearningModulesListPage({ 
  modules, 
  onBack, 
  onModuleClick 
}: LearningModulesListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [displayCount, setDisplayCount] = useState(10);

  const categories = ['All', 'Programming', 'Computer Science', 'Design', 'Data Science', 'Business'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating-high', label: 'Highest Rated' },
    { value: 'rating-low', label: 'Lowest Rated' },
    { value: 'enrolled-high', label: 'Most Enrolled' },
    { value: 'duration-short', label: 'Shortest Duration' },
    { value: 'duration-long', label: 'Longest Duration' },
  ];

  // Filter modules
  const filteredModules = modules.filter((module) => {
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || module.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'All' || module.difficulty === difficultyFilter;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  // Sort modules
  const sortedModules = [...filteredModules].sort((a, b) => {
    switch (sortBy) {
      case 'rating-high':
        return b.rating - a.rating;
      case 'rating-low':
        return a.rating - b.rating;
      case 'enrolled-high':
        return b.enrolledCount - a.enrolledCount;
      case 'duration-short':
        return parseInt(a.estimatedTime) - parseInt(b.estimatedTime);
      case 'duration-long':
        return parseInt(b.estimatedTime) - parseInt(a.estimatedTime);
      default:
        return 0;
    }
  });

  // Paginated modules (infinite scroll simulation)
  const displayedModules = sortedModules.slice(0, displayCount);
  const hasMore = displayCount < sortedModules.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 10, sortedModules.length));
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2>All Learning Modules</h2>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 mb-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={sortBy === option.value ? 'bg-teal-50' : ''}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar mb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
                  categoryFilter === category
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-foreground hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setDifficultyFilter(difficulty)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
                  difficultyFilter === difficulty
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-foreground hover:bg-gray-200'
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {sortedModules.length} modules found
        </p>

        {displayedModules.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No learning modules found</p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {displayedModules.map((module) => (
                <LearningModuleCard
                  key={module.id}
                  {...module}
                  onClick={onModuleClick}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="mt-6 text-center">
                <Button
                  onClick={handleLoadMore}
                  variant="outline"
                  className="w-full"
                >
                  Load More Modules
                </Button>
              </div>
            )}

            {!hasMore && sortedModules.length > 10 && (
              <p className="text-center text-sm text-muted-foreground mt-6">
                You've reached the end
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
