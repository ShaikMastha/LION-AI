import React, { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import { Message } from '../types/chat';

interface ChatAreaProps {
  messages: Message[];
}

export const ChatArea: React.FC<ChatAreaProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {messages.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <span className="text-white font-bold text-4xl">🦁</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to LION AI</h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
              Your advanced AI assistant for programming, calculations, and intelligent problem-solving across all technologies.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-4">💻</div>
                <h3 className="font-bold text-gray-800 mb-3">Programming</h3>
                <p className="text-sm text-gray-600">Python, JavaScript, Java, C++, React, Node.js and more</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-4">🧮</div>
                <h3 className="font-bold text-gray-800 mb-3">Mathematics</h3>
                <p className="text-sm text-gray-600">Complex calculations, equations, and mathematical functions</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-4">🌐</div>
                <h3 className="font-bold text-gray-800 mb-3">Web Development</h3>
                <p className="text-sm text-gray-600">Frontend, backend, databases, and full-stack solutions</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-4">🔧</div>
                <h3 className="font-bold text-gray-800 mb-3">Problem Solving</h3>
                <p className="text-sm text-gray-600">Algorithms, data structures, and technical solutions</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-200 max-w-3xl mx-auto">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Try asking me:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="space-y-2">
                  <p className="text-amber-800 font-medium">• "Calculate 25 * 4 + 10"</p>
                  <p className="text-amber-800 font-medium">• "How do I create a React component?"</p>
                  <p className="text-amber-800 font-medium">• "Explain Python decorators"</p>
                </div>
                <div className="space-y-2">
                  <p className="text-amber-800 font-medium">• "What is binary search?"</p>
                  <p className="text-amber-800 font-medium">• "SQL JOIN examples"</p>
                  <p className="text-amber-800 font-medium">• "Square root of 144"</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};