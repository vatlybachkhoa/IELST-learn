import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Flashcards from './components/Flashcards';
import Writing from './components/Writing';
import Reading from './components/Reading';
import Listening from './components/Listening';
import Speaking from './components/Speaking';
import Grammar from './components/Grammar';
import { ViewState, UserProgress, Difficulty } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Intermediate);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    points: 0,
    level: 1,
    streak: 1,
    badges: [],
    completedLessons: 0
  });
  
  // Persist progress
  useEffect(() => {
    const saved = localStorage.getItem('ielts_progress');
    if (saved) {
        setUserProgress(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ielts_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  const addPoints = (amount: number) => {
    setUserProgress(prev => {
        const newPoints = prev.points + amount;
        const newLevel = Math.floor(newPoints / 100) + 1;
        return { ...prev, points: newPoints, level: newLevel };
    });
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userProgress={userProgress} setView={setCurrentView} />;
      case 'vocabulary':
        return <Flashcards addPoints={addPoints} difficulty={difficulty} />;
      case 'writing':
        return <Writing difficulty={difficulty} />;
      case 'reading':
        return <Reading addPoints={addPoints} difficulty={difficulty} />;
      case 'listening':
        return <Listening addPoints={addPoints} difficulty={difficulty} />;
      case 'speaking':
        return <Speaking addPoints={addPoints} difficulty={difficulty} />;
      case 'grammar':
        return <Grammar addPoints={addPoints} difficulty={difficulty} setView={setCurrentView} />;
      default:
        return (
            <div className="flex flex-col items-center justify-center h-64">
                <p className="text-gray-400">Chức năng đang được phát triển...</p>
                <button onClick={() => setCurrentView('dashboard')} className="mt-4 text-primary hover:underline">Quay lại Dashboard</button>
            </div>
        );
    }
  };

  return (
    <Layout 
        currentView={currentView} 
        setView={setCurrentView} 
        userProgress={userProgress}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
    >
      {renderView()}
    </Layout>
  );
};

export default App;