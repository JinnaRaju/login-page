
import React, { useState } from 'react';
import Input from './common/Input';
import Button from './common/Button';
import SocialButton from './common/SocialButton';
import { GoogleIcon, AppleIcon } from './common/Icons';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log({ email, password });
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-2">Welcome Back!</h2>
      <p className="text-center text-gray-400 mb-8">Sign in to continue your journey.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="email"
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          id="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          showPasswordToggle
          isPasswordVisible={showPassword}
          onPasswordToggle={() => setShowPassword(!showPassword)}
        />
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">Remember me</label>
            </div>
            <div className="text-sm">
                <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300">
                Forgot your password?
                </a>
            </div>
        </div>
        <Button type="submit">
          Sign In
        </Button>
      </form>
      <div className="my-6 flex items-center">
        <div className="flex-grow border-t border-gray-600"></div>
        <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
        <div className="flex-grow border-t border-gray-600"></div>
      </div>
      <div className="space-y-4">
        <SocialButton icon={<GoogleIcon />} text="Sign in with Google" />
        <SocialButton icon={<AppleIcon />} text="Sign in with Apple" />
      </div>
    </div>
  );
};

export default Login;
