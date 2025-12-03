import { Bell, Search, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeaderProps {
  onSearchClick?: () => void;
  onNotificationClick?: () => void;
  onChatClick?: () => void;
}

export function Header({ onSearchClick, onNotificationClick, onChatClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-border">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-1">
          <img
            src="/logo.png"
            alt="Educational Learning Platform"
            className="h-24 md:h-32 object-contain transition-all duration-200"
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onSearchClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={onChatClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          <button
            onClick={onNotificationClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
