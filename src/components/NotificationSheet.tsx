import { Trophy, Gift, AlertCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Badge } from './ui/badge';

interface NotificationSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Notification {
  id: string;
  type: 'win' | 'reward' | 'info';
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export function NotificationSheet({ open, onOpenChange }: NotificationSheetProps) {
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'win',
      title: 'Contest Won!',
      message: 'Congratulations! You won the Brain Teaser Challenge',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: '2',
      type: 'reward',
      title: 'Reward Unlocked',
      message: 'You earned 150 points for completing daily challenges',
      time: '5 hours ago',
      unread: true,
    },
    {
      id: '3',
      type: 'info',
      title: 'New Contest Available',
      message: 'Speed Math Challenge starts in 1 hour',
      time: '1 day ago',
      unread: false,
    },
    {
      id: '4',
      type: 'win',
      title: 'Top 3 Finish',
      message: 'You finished 3rd in the Word Master contest',
      time: '2 days ago',
      unread: false,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'win':
        return <Trophy className="w-5 h-5 text-yellow-600" />;
      case 'reward':
        return <Gift className="w-5 h-5 text-orange-600" />;
      case 'info':
        return <AlertCircle className="w-5 h-5 text-blue-600" />;
      default:
        return null;
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Notifications</SheetTitle>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="bg-orange-500 text-white">
                {unreadCount} new
              </Badge>
            )}
          </div>
          <SheetDescription>
            View your contest updates, wins, and rewards
          </SheetDescription>
        </SheetHeader>
        
        <div className="mt-6 space-y-3">
          {notifications.map((notification) => (
            <button
              key={notification.id}
              className={`w-full text-left p-4 rounded-lg border transition-colors ${
                notification.unread
                  ? 'bg-orange-50 border-orange-200 hover:bg-orange-100'
                  : 'bg-white border-border hover:bg-accent'
              }`}
            >
              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm">{notification.title}</h4>
                    {notification.unread && (
                      <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.time}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
