import { useState } from 'react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { 
  Search, Send, MoreVertical, ArrowLeft, Smile, 
  Paperclip, Image as ImageIcon, Mic
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ChatPageProps {
  onBack?: () => void;
  onUserClick?: (userId: string) => void;
}

export function ChatPage({ onBack, onUserClick }: ChatPageProps) {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock chat list
  const chats = [
    {
      id: 'chat-1',
      userId: 'user-1',
      name: 'Alex Chen',
      avatar: 'AC',
      lastMessage: 'Hey! Ready for the next contest?',
      timestamp: '2 min ago',
      unread: 2,
      online: true,
    },
    {
      id: 'chat-2',
      userId: 'user-2',
      name: 'Sarah Miller',
      avatar: 'SM',
      lastMessage: 'Thanks for the tips!',
      timestamp: '1 hour ago',
      unread: 0,
      online: true,
    },
    {
      id: 'chat-3',
      userId: 'user-3',
      name: 'Mike Johnson',
      avatar: 'MJ',
      lastMessage: 'See you in the leaderboard 😄',
      timestamp: '3 hours ago',
      unread: 1,
      online: false,
    },
    {
      id: 'chat-4',
      userId: 'user-4',
      name: 'Emma Davis',
      avatar: 'ED',
      lastMessage: 'Good game yesterday!',
      timestamp: 'Yesterday',
      unread: 0,
      online: false,
    },
    {
      id: 'chat-5',
      userId: 'user-5',
      name: 'Lisa Wang',
      avatar: 'LW',
      lastMessage: 'Can you help me with level 3?',
      timestamp: '2 days ago',
      unread: 0,
      online: true,
    },
  ];

  // Mock messages for selected chat
  const messages = [
    {
      id: 'msg-1',
      senderId: 'user-1',
      text: 'Hey! Did you see the new contest?',
      timestamp: '10:30 AM',
      isOwn: false,
    },
    {
      id: 'msg-2',
      senderId: 'me',
      text: 'Yeah! Looks challenging 🔥',
      timestamp: '10:32 AM',
      isOwn: true,
    },
    {
      id: 'msg-3',
      senderId: 'user-1',
      text: 'Want to compete together?',
      timestamp: '10:33 AM',
      isOwn: false,
    },
    {
      id: 'msg-4',
      senderId: 'me',
      text: "Sure! Let's crush it 💪",
      timestamp: '10:35 AM',
      isOwn: true,
    },
    {
      id: 'msg-5',
      senderId: 'user-1',
      text: 'Hey! Ready for the next contest?',
      timestamp: 'Just now',
      isOwn: false,
    },
  ];

  const selectedChatData = chats.find(c => c.id === selectedChat);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (selectedChat && selectedChatData) {
    // Chat conversation view
    return (
      <div className="min-h-screen bg-white flex flex-col pb-20">
        {/* Chat Header */}
        <div className="sticky top-0 z-20 bg-white border-b border-border">
          <div className="p-4 flex items-center gap-3">
            <button
              onClick={() => setSelectedChat(null)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              className="flex items-center gap-3 flex-1"
              onClick={() => onUserClick?.(selectedChatData.userId)}
            >
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-teal-600 text-white">
                    {selectedChatData.avatar}
                  </AvatarFallback>
                </Avatar>
                {selectedChatData.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>
              <div className="text-left">
                <p>{selectedChatData.name}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedChatData.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Profile</DropdownMenuItem>
                <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
                <DropdownMenuItem>Clear Chat</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">Block User</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] ${
                    msg.isOwn
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-100 text-foreground'
                  } rounded-2xl px-4 py-2`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.isOwn ? 'text-orange-200' : 'text-muted-foreground'
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4">
          <div className="flex items-end gap-2">
            <button className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="flex-1 flex items-end gap-2 bg-gray-100 rounded-full px-4 py-2">
              <Input
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
              />
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <Smile className="w-5 h-5" />
              </button>
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Chat list view
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-border">
        <div className="p-4">
          <h2>Messages</h2>
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="p-4 space-y-2">
        {filteredChats.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No chats found</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <Card
              key={chat.id}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedChat(chat.id)}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-teal-600 text-white">
                      {chat.avatar}
                    </AvatarFallback>
                  </Avatar>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <p className="truncate">{chat.name}</p>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {chat.timestamp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate">
                      {chat.lastMessage}
                    </p>
                    {chat.unread > 0 && (
                      <Badge className="bg-orange-600 text-white ml-2 flex-shrink-0">
                        {chat.unread}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
