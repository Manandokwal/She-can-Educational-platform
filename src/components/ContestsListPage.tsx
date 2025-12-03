import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ContestCard } from './ContestCard';
import { ArrowLeft, Search, SlidersHorizontal, Trophy } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ContestsListPageProps {
  contests: any[];
  onBack: () => void;
  onContestClick: (contest: any) => void;
}

export function ContestsListPage({ contests, onBack, onContestClick }: ContestsListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [displayCount, setDisplayCount] = useState(10);

  const categories = ['All', 'Gaming', 'Quiz', 'Puzzle', 'Word Games', 'Math'];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'ending-soon', label: 'Ending Soon' },
    { value: 'participants-high', label: 'Most Participants' },
    { value: 'participants-low', label: 'Least Participants' },
    { value: 'reward-high', label: 'Highest Reward' },
  ];

  // Filter contests
  const filteredContests = contests.filter((contest) => {
    const matchesSearch = contest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contest.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || contest.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Sort contests
  const sortedContests = [...filteredContests].sort((a, b) => {
    switch (sortBy) {
      case 'participants-high':
        return (b.participants || 0) - (a.participants || 0);
      case 'participants-low':
        return (a.participants || 0) - (b.participants || 0);
      case 'ending-soon':
        // Mock sorting by ending soon
        return 0;
      case 'reward-high':
        // Mock sorting by reward value
        return 0;
      default:
        return 0;
    }
  });

  // Paginated contests (infinite scroll simulation)
  const displayedContests = sortedContests.slice(0, displayCount);
  const hasMore = displayCount < sortedContests.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 10, sortedContests.length));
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
            <h2>All Contests</h2>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search contests..."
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
                    className={sortBy === option.value ? 'bg-orange-50' : ''}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
                  categoryFilter === category
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-foreground hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {sortedContests.length} contests found
        </p>

        {displayedContests.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No contests found</p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {displayedContests.map((contest, index) => (
                <ContestCard
                  key={index}
                  {...contest}
                  onClick={() => onContestClick(contest)}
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
                  Load More Contests
                </Button>
              </div>
            )}

            {!hasMore && sortedContests.length > 10 && (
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
