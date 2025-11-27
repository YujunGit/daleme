import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      navigate('/');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
           <h1 className="text-3xl font-black text-primary mb-2">搭了么</h1>
           <p className="text-gray-400 text-sm">Find your perfect DaZi nearby</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">邮箱登录</label>
             <input 
               type="email" 
               required
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
               placeholder="name@example.com"
             />
           </div>

           <button 
             type="submit"
             className="w-full bg-primary hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition-colors shadow-lg shadow-yellow-200"
           >
             进入社区
           </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          注册即代表同意《用户协议》与《隐私政策》<br/>
          (Demo Mode: Any email works)
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
