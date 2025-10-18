
import React, { useState } from 'react';
import Input from './common/Input';
import Button from './common/Button';
import SocialButton from './common/SocialButton';
import { GoogleIcon, AppleIcon } from './common/Icons';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle signup logic here
    console.log({ name, email, password });
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-2">Create an Account</h2>
      <p className="text-center text-gray-400 mb-8">Start your new adventure with us.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="name"
          type="text"
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          id="signup-email"
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          id="signup-password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          showPasswordToggle
          isPasswordVisible={showPassword}
          onPasswordToggle={() => setShowPassword(!showPassword)}
        />
         <div className="flex items-start">
            <div className="flex items-center h-5">
                <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700 rounded" required />
            </div>
            <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-gray-400">I agree to the <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300">Terms and Conditions</a></label>
            </div>
        </div>
        <Button type="submit">
          Create Account
        </Button>
      </form>
      <div className="my-6 flex items-center">
        <div className="flex-grow border-t border-gray-600"></div>
        <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
        <div className="flex-grow border-t border-gray-600"></div>
      </div>
      <div className="space-y-4">
        <SocialButton icon={<GoogleIcon />} text="Sign up with Google" />
        <SocialButton icon={<AppleIcon />} text="Sign up with Apple" />
      </div>
    </div>
  );
};

export default Signup;
