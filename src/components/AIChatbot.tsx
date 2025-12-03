import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Loader2, Sparkles, Bot, User } from 'lucide-react';
import { Button } from './ui/button';

interface Message {
    id: string;
    content: string;
    role: 'user' | 'assistant';
    timestamp: Date;
}

interface AIChatbotProps {
    isOpen: boolean;
    onClose: () => void;
}

const BACKEND_API_URL = 'http://localhost:5000/api/chat';

export function AIChatbot({ isOpen, onClose }: AIChatbotProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            content: 'Hello! 👋 I\'m your AI assistant powered by advanced language models. I\'m here to help answer your questions, provide information, and assist you with various tasks. How can I help you today?',
            role: 'assistant',
            timestamp: new Date(),
        },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus input when chatbot opens
    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    const sendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            content: inputValue,
            role: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        const currentInput = inputValue;
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch(BACKEND_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userInput: currentInput
                }),
            });

            if (!response.ok) {
                throw new Error(`Backend returned ${response.status}`);
            }

            const data = await response.json();
            const aiResponse = data.response || data.output || data.result || data.message || 'I received your message but couldn\'t generate a response.';

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                content: typeof aiResponse === 'string' ? aiResponse : JSON.stringify(aiResponse),
                role: 'assistant',
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Error calling AI API:', error);

            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                content: 'I apologize, but I\'m having trouble connecting to my AI service right now. Please try again in a moment.',
                role: 'assistant',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop with blur effect */}
            <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all duration-300"
                onClick={onClose}
            />

            {/* Chatbot Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-[420px] bg-white shadow-2xl z-50 flex flex-col transform transition-all duration-300 ease-out ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                    }`}
            >
                {/* Header (solid color for better contrast) */}
                <div className="relative flex items-center justify-between p-5 border-b border-gray-200 bg-blue-600 shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center ring-2 ring-white/30">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                AI Assistant
                                <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                            </h2>
                            <p className="text-xs text-white/90 font-medium">Online • Ready to help</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-200 hover:rotate-90 transform"
                        aria-label="Close chat"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50/50 to-white">
                    {messages.map((message, index) => (
                        <div
                            key={message.id}
                            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'
                                } animate-in fade-in slide-in-from-bottom-2 duration-300`}
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {message.role === 'assistant' && (
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                            )}

                            <div
                                className={`group relative max-w-[75%] rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md ${message.role === 'user'
                                        ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-br-md'
                                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-md'
                                    }`}
                            >
                                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                                    {message.content}
                                </p>
                                <p
                                    className={`text-xs mt-1.5 ${message.role === 'user' ? 'text-white/70' : 'text-gray-500'
                                        }`}
                                >
                                    {message.timestamp.toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </p>
                            </div>

                            {message.role === 'user' && (
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center shadow-md">
                                    <User className="w-5 h-5 text-white" />
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isLoading && (
                        <div className="flex gap-3 justify-start animate-in fade-in slide-in-from-bottom-2">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
                                <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-5 py-3 shadow-sm">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                        <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                    </div>
                                    <span className="text-sm text-gray-600 ml-1">AI is thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-gray-200 bg-white shadow-lg">
                    <div className="flex gap-2 items-end">
                        <div className="flex-1 relative">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                disabled={isLoading}
                                className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm bg-gray-50 hover:bg-white"
                            />
                            {inputValue && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                                    {inputValue.length}
                                </div>
                            )}
                        </div>
                        <Button
                            onClick={sendMessage}
                            disabled={!inputValue.trim() || isLoading}
                            className="h-12 w-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 flex items-center justify-center"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <Send className="w-5 h-5" />
                            )}
                        </Button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                        Powered by AI • Press Enter to send
                    </p>
                </div>
            </div>
        </>
    );
}
