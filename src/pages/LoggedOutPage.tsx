import React from 'react';
import { Building2, LogIn } from 'lucide-react';

interface LoggedOutPageProps {
  onBackToLogin: () => void;
}

export const LoggedOutPage: React.FC<LoggedOutPageProps> = ({ onBackToLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Building2 className="h-16 w-16 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
            You've Been Logged Out
          </h1>
          
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Thank you for using EstateHub. We hope to see you again soon!
          </p>
          
          <button
            onClick={onBackToLogin}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <LogIn className="h-5 w-5" />
            <span>Back to Login</span>
          </button>
        </div>
      </div>
    </div>
  );
};