import React, { useState, KeyboardEvent } from 'react';
import { Send, Code, Calculator, Brain } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    { icon: Calculator, text: "Calculate 15 * 8", category: "Math" },
    { icon: Code, text: "Explain React hooks", category: "Programming" },
    { icon: Brain, text: "How does binary search work?", category: "Algorithm" },
  ];

  const handleQuickPrompt = (prompt: string) => {
    if (!disabled) {
      onSendMessage(prompt);
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white">
      {/* Quick Prompts */}
      <div className="max-w-5xl mx-auto px-4 py-3 border-b border-gray-100">
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleQuickPrompt(prompt.text)}
              disabled={disabled}
              className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-800 rounded-full text-sm hover:from-amber-100 hover:to-orange-100 transition-all duration-200 border border-amber-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <prompt.icon className="w-4 h-4" />
              <span>{prompt.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Input */}
      <div className="max-w-5xl mx-auto p-4">
        <div className="flex items-end space-x-4">
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask LION AI anything... Programming, math, algorithms, web development, and more!"
              disabled={disabled}
              rows={1}
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none min-h-[56px] max-h-40 disabled:bg-gray-100 text-gray-800 placeholder-gray-500"
              style={{ height: 'auto' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            />
          </div>
          
          <button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            className="p-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-2xl hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex-shrink-0 shadow-lg"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
        
        <div className="mt-3 flex items-center justify-center space-x-6 text-xs text-gray-500">
          <span className="flex items-center space-x-1">
            <Calculator className="w-3 h-3" />
            <span>Math & Calculations</span>
          </span>
          <span className="flex items-center space-x-1">
            <Code className="w-3 h-3" />
            <span>All Programming Languages</span>
          </span>
          <span className="flex items-center space-x-1">
            <Brain className="w-3 h-3" />
            <span>Algorithms & Problem Solving</span>
          </span>
        </div>
      </div>
    </div>
  );
};