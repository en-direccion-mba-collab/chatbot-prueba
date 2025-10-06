
import React from 'react';
import { BotAvatar } from './icons/BotAvatar';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-end gap-2">
      <div className="flex-shrink-0">
        <BotAvatar className="h-8 w-8" />
      </div>
      <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-bl-none shadow-md flex items-center space-x-1.5">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};

export default TypingIndicator;
