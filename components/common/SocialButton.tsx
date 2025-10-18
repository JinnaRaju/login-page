
import React from 'react';

interface SocialButtonProps {
  icon: React.ReactNode;
  text: string;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon, text }) => {
  return (
    <button className="w-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-colors duration-300">
      <span className="mr-3">{icon}</span>
      {text}
    </button>
  );
};

export default SocialButton;
