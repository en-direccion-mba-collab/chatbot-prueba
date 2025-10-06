
import React from 'react';

export const BotAvatar: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <div className="rounded-full bg-gradient-to-br from-indigo-400 to-sky-400 p-1 shadow-lg">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="white" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 8c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4z"/>
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20z"/>
      <path d="M7.5 12.5c0 .828.672 1.5 1.5 1.5s1.5-.672 1.5-1.5c0-.829-.672-1.5-1.5-1.5s-1.5.671-1.5 1.5z"/>
      <path d="M13.5 12.5c0 .828.672 1.5 1.5 1.5s1.5-.672 1.5-1.5c0-.829-.672-1.5-1.5-1.5s-1.5.671-1.5 1.5z"/>
      <path d="M8 8.5c.5-1 1.5-1.5 2.5-1.5"/>
      <path d="M13.5 7c1 0 2 .5 2.5 1.5"/>
      <path d="M9 16c.5.5 1.5 1 3 1s2.5-.5 3-1"/>
      <path d="M3.5 9a.5.5 0 011 0 .5.5 0 01-1 0z"/>
      <path d="M19.5 9a.5.5 0 011 0 .5.5 0 01-1 0z"/>
    </svg>
  </div>
);
