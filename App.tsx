import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import ChatRoom from './pages/ChatRoom';
import AuthPage from './pages/AuthPage';
import AIChat from './components/AIChat';
import { AuthProvider } from './context/AuthContext';
import { CityProvider } from './context/CityContext';

const AppContent: React.FC = () => {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  return (
    <Layout onOpenAI={() => setIsAIChatOpen(true)}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/chat/:userId" element={<ChatRoom />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AIChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CityProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route path="/*" element={<AppContent />} />
          </Routes>
        </HashRouter>
      </CityProvider>
    </AuthProvider>
  );
};

export default App;