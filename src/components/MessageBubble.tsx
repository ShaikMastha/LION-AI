import React from 'react';
import { Message } from '../types/chat';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Function to render message content with code blocks and formatting
  const renderContent = (content: string) => {
    // Split content by code blocks
    const parts = content.split(/```(\w+)?\n([\s\S]*?)```/g);
    
    return parts.map((part, index) => {
      // Every third element starting from index 2 is code content
      if ((index - 2) % 3 === 0 && index > 0) {
        const language = parts[index - 1] || 'text';
        return (
          <pre key={index} className="bg-gray-900 text-green-400 p-4 rounded-lg my-3 overflow-x-auto text-sm">
            <code className={`language-${language}`}>{part}</code>
          </pre>
        );
      }
      
      // Handle inline code
      const inlineCodeParts = part.split(/`([^`]+)`/g);
      return inlineCodeParts.map((inlinePart, inlineIndex) => {
        if (inlineIndex % 2 === 1) {
          return (
            <code key={`${index}-${inlineIndex}`} className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-sm font-mono">
              {inlinePart}
            </code>
          );
        }
        
        // Handle bold text
        const boldParts = inlinePart.split(/\*\*([^*]+)\*\*/g);
        return boldParts.map((boldPart, boldIndex) => {
          if (boldIndex % 2 === 1) {
            return <strong key={`${index}-${inlineIndex}-${boldIndex}`} className="font-bold">{boldPart}</strong>;
          }
          return boldPart;
        });
      });
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
      <div className={`max-w-[85%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`
          px-6 py-4 rounded-2xl shadow-lg
          ${isUser 
            ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white ml-4' 
            : 'bg-white text-gray-800 mr-4 border border-gray-200'
          }
        `}>
          {message.isTyping ? (
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-sm text-gray-600">LION AI is thinking...</span>
            </div>
          ) : (
            <div className="leading-relaxed">
              {renderContent(message.content)}
            </div>
          )}
        </div>
        
        <div className={`text-xs text-gray-500 mt-2 ${isUser ? 'text-right' : 'text-left'}`}>
          {!message.isTyping && (
            <>
              {isUser ? 'You' : 'LION AI'} • {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </>
          )}
        </div>
      </div>
      
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'order-1' : 'order-2'}`}>
        {isUser ? (
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">U</span>
          </div>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-sm">🦁</span>
          </div>
        )}
      </div>
    </div>
  );
};