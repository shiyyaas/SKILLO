import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { LoadingPage } from '@/app/components/LoadingPage';
import { LoginPage } from '@/app/pages/LoginPage';
import { HomePage } from '@/app/pages/HomePage';
import { CategoryPage } from '@/app/pages/CategoryPage';
import { ProfilePage } from '@/app/pages/ProfilePage';
import { ChatPage } from '@/app/pages/ChatPage';
import { SkillRoomPage } from '@/app/pages/SkillRoomPage';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      // For demo purposes, auto-authenticate after loading
      setIsAuthenticated(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} 
        />
        <Route 
          path="/" 
          element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/category/:category" 
          element={isAuthenticated ? <CategoryPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/profile" 
          element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/chat" 
          element={isAuthenticated ? <ChatPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/skill-room" 
          element={isAuthenticated ? <SkillRoomPage /> : <Navigate to="/login" />} 
        />
      </Routes>
    </BrowserRouter>
  );
}
