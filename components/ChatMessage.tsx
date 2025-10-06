
import React from 'react';
import { Message, MessageRole } from '../types';
import { BotAvatar } from './icons/BotAvatar';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  const wrapperClasses = `flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-lg lg:max-w-xl px-4 py-3 rounded-2xl shadow-md whitespace-pre-wrap ${
    isUser
      ? 'bg-indigo-500 text-white rounded-br-none'
      : 'bg-white text-gray-800 rounded-bl-none'
  }`;

  return (
    <div className={wrapperClasses}>
      {!isUser && (
        <div className="flex-shrink-0">
          <BotAvatar className="h-8 w-8" />
        </div>
      )}
      <div className={bubbleClasses}>
        <p>{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
