import { useState, useCallback } from 'react';
import { Message, Conversation } from '../types/chat';
import { lionAI } from '../utils/aiEngine';

export const useChat = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

  const createNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: generateId(),
      title: 'New Conversation',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
    return newConversation.id;
  }, []);

  const getCurrentConversation = useCallback(() => {
    if (!activeConversationId) return null;
    return conversations.find(conv => conv.id === activeConversationId) || null;
  }, [conversations, activeConversationId]);

  const updateConversationTitle = useCallback((conversationId: string, firstMessage: string) => {
    const title = firstMessage.length > 50 
      ? firstMessage.substring(0, 47) + '...' 
      : firstMessage;
    
    setConversations(prev => 
      prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, title, updatedAt: new Date() }
          : conv
      )
    );
  }, []);

  const addMessage = useCallback((conversationId: string, message: Omit<Message, 'id'>) => {
    const newMessage: Message = {
      ...message,
      id: generateId(),
    };

    setConversations(prev => 
      prev.map(conv => 
        conv.id === conversationId
          ? { 
              ...conv, 
              messages: [...conv.messages, newMessage],
              updatedAt: new Date()
            }
          : conv
      )
    );

    return newMessage;
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    let conversationId = activeConversationId;
    
    // Create new conversation if none exists
    if (!conversationId) {
      conversationId = createNewConversation();
    }

    // Add user message
    const userMessage = addMessage(conversationId, {
      content,
      role: 'user',
      timestamp: new Date()
    });

    // Update conversation title if it's the first message
    const currentConv = conversations.find(conv => conv.id === conversationId);
    if (currentConv && currentConv.messages.length === 0) {
      updateConversationTitle(conversationId, content);
    }

    // Add typing indicator
    const typingMessage = addMessage(conversationId, {
      content: '',
      role: 'assistant',
      timestamp: new Date(),
      isTyping: true
    });

    setIsLoading(true);

    try {
      // Simulate thinking delay
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
      
      // Get AI response
      const aiResponse = await lionAI.processInput(content, conversationId);

      // Remove typing indicator and add actual response
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversationId
            ? {
                ...conv,
                messages: [
                  ...conv.messages.filter(msg => msg.id !== typingMessage.id),
                  {
                    id: generateId(),
                    content: aiResponse,
                    role: 'assistant' as const,
                    timestamp: new Date()
                  }
                ],
                updatedAt: new Date()
              }
            : conv
        )
      );
    } catch (error) {
      // Remove typing indicator and add error message
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversationId
            ? {
                ...conv,
                messages: [
                  ...conv.messages.filter(msg => msg.id !== typingMessage.id),
                  {
                    id: generateId(),
                    content: "I apologize, but I encountered an error processing your request. Please try again.",
                    role: 'assistant' as const,
                    timestamp: new Date()
                  }
                ],
                updatedAt: new Date()
              }
            : conv
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [activeConversationId, conversations, createNewConversation, addMessage, updateConversationTitle]);

  const selectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
  }, []);

  return {
    conversations,
    activeConversationId,
    currentConversation: getCurrentConversation(),
    isLoading,
    sendMessage,
    createNewConversation,
    selectConversation
  };
};