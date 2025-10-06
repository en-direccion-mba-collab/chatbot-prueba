
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Message, MessageRole } from './types';
import { sendMessageToGemini, startChat } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import { BotAvatar } from './components/icons/BotAvatar';
import type { Chat } from '@google/genai';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const initialBotMessage: Message = {
          role: MessageRole.MODEL,
          text: `Bonjour Amaia! ✨ Je suis ton tuteur magique. Je suis tellement content de t'aider à apprendre le français et plein d'autres choses amusantes. Prête à commencer une aventure? 🐾📚`,
      };
      
      const { chat, history } = await startChat();
      chatSessionRef.current = chat;
      
      const historyMessages: Message[] = history.map(h => ({
        role: h.role === 'user' ? MessageRole.USER : MessageRole.MODEL,
        text: h.parts.map(p => p.text).join('')
      }));

      setMessages([...historyMessages, initialBotMessage]);
      
    } catch (e) {
      console.error('Failed to initialize chat:', e);
      setError('No se pudo iniciar el chat. ¿Está configurada la clave de API?');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim() || isLoading) return;

    const userMessage: Message = { role: MessageRole.USER, text: userInput };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      if (!chatSessionRef.current) {
        throw new Error('Chat session not initialized.');
      }
      const botResponseText = await sendMessageToGemini(chatSessionRef.current, userInput);
      const botMessage: Message = { role: MessageRole.MODEL, text: botResponseText };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (e) {
      console.error('Failed to send message:', e);
      const errorMessage = '¡Uy! Algo salió mal. Por favor, inténtalo de nuevo.';
      setError(errorMessage);
      setMessages((prevMessages) => [...prevMessages, { role: MessageRole.MODEL, text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-sky-100 to-indigo-200">
      <header className="bg-white/80 backdrop-blur-sm shadow-md p-4 flex items-center justify-center sticky top-0 z-10">
        <BotAvatar className="h-10 w-10 mr-3" />
        <h1 className="text-2xl font-bold text-gray-800">Tutor Mágico para Amaia</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && <TypingIndicator />}
          {error && !isLoading && (
              <div className="text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm p-4 sticky bottom-0">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
