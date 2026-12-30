// ButtonPause.tsx
import React from 'react';
import { FaPause, FaPlay } from "react-icons/fa6";

interface ButtonPauseProps {
  onClick: () => void;
  isPlaying: boolean;
}

export const ButtonPause: React.FC<ButtonPauseProps> = ({ onClick, isPlaying }) => {
  return (
    <button onClick={onClick} aria-label={isPlaying ? 'Pause slider' : 'Play slider'} className="p-4 text-primary bg-gray-200 rounded-full bg-opacity-70 text-lg">
      {isPlaying ? <FaPause /> : <FaPlay />}
    </button>
  );
};
