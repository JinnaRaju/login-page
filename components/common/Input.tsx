
import React from 'react';
import { EyeIcon, EyeSlashIcon } from './Icons';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  showPasswordToggle?: boolean;
  isPasswordVisible?: boolean;
  onPasswordToggle?: () => void;
}

const Input: React.FC<InputProps> = ({ 
  id, 
  label, 
  type, 
  showPasswordToggle = false,
  isPasswordVisible = false,
  onPasswordToggle,
  ...props 
}) => {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        className="peer h-12 w-full border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-indigo-500 bg-transparent"
        placeholder={label}
        {...props}
      />
      <label
        htmlFor={id}
        className="absolute left-0 -top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-indigo-400 peer-focus:text-sm"
      >
        {label}
      </label>
      {showPasswordToggle && (
        <button
          type="button"
          onClick={onPasswordToggle}
          className="absolute right-0 top-3 text-gray-400 hover:text-white"
          aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
        >
          {isPasswordVisible ? <EyeSlashIcon /> : <EyeIcon />}
        </button>
      )}
    </div>
  );
};

export default Input;
