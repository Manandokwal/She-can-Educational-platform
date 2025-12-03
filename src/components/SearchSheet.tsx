import { Search, X, TrendingUp } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Input } from './ui/input';
import { useState } from 'react';

interface SearchSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchSheet({ open, onOpenChange }: SearchSheetProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const trendingSearches = [
    'Quiz Contests',
    'Brain Teasers',
    'Word Games',
    'Math Challenges',
    'Trivia Night',
  ];

  const recentSearches = ['Logic Puzzles', 'Speed Math'];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="top" className="h-full">
        <SheetHeader>
          <SheetTitle>Search Contests</SheetTitle>
          <SheetDescription>
            Find contests by searching or browse trending topics
          </SheetDescription>
        </SheetHeader>
        
        <div className="mt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for contests..."
              className="pl-10 pr-10"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
          </div>

          {!searchQuery && (
            <div className="mt-8 space-y-6">
              {recentSearches.length > 0 && (
                <div>
                  <h4 className="mb-3 text-muted-foreground">Recent Searches</h4>
                  <div className="space-y-2">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => setSearchQuery(search)}
                        className="flex items-center gap-3 w-full p-3 hover:bg-accent rounded-lg transition-colors text-left"
                      >
                        <Search className="w-4 h-4 text-muted-foreground" />
                        <span>{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="mb-3 text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Trending
                </h4>
                <div className="space-y-2">
                  {trendingSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(search)}
                      className="flex items-center gap-3 w-full p-3 hover:bg-accent rounded-lg transition-colors text-left"
                    >
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                      <span>{search}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
