import React from 'react';
import { Plus, MessageCircle, Settings } from 'lucide-react';
import { Conversation } from '../types/chat';

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  isOpen,
  onClose
}) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:relative left-0 top-0 h-full w-80 bg-gradient-to-b from-amber-50 to-orange-50 
        border-r-2 border-amber-200 transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-amber-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🦁</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-amber-900">LION AI</h1>
              <p className="text-sm text-amber-700">Advanced AI Assistant</p>
            </div>
          </div>
          
          <button
            onClick={onNewConversation}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">New Conversation</span>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <h2 className="text-sm font-semibold text-amber-800 mb-3 px-2">Recent Conversations</h2>
          <div className="space-y-2">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => onSelectConversation(conversation.id)}
                className={`
                  w-full text-left px-3 py-3 rounded-lg transition-all duration-200 group
                  ${activeConversationId === conversation.id 
                    ? 'bg-amber-200 text-amber-900 shadow-md' 
                    : 'hover:bg-amber-100 text-amber-800 hover:text-amber-900'
                  }
                `}
              >
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{conversation.title}</p>
                    <p className="text-xs opacity-75">
                      {conversation.updatedAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-amber-200">
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-amber-700 hover:text-amber-900 hover:bg-amber-100 rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
            <span className="text-sm">Settings</span>
          </button>
        </div>
      </div>
    </>
  );
};