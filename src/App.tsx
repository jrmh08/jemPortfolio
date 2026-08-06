import { useState, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';

type Tab = 'home' | 'about' | 'projects';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const navigate = useCallback((tab: Tab) => setActiveTab(tab), []);

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <Navbar activeTab={activeTab} onTabChange={navigate} />
      <main className="flex-1 w-full flex flex-col">
        {activeTab === 'home' && (
          <div className="animate-fade-in flex-1 flex flex-col">
            <Home onViewWork={() => navigate('projects')} onAbout={() => navigate('about')} />
          </div>
        )}
        {activeTab === 'about' && (
          <div className="animate-fade-in flex-1 flex flex-col">
            <About />
          </div>
        )}
        {activeTab === 'projects' && (
          <div className="animate-fade-in flex-1 flex flex-col">
            <Projects />
          </div>
        )}
      </main>
    </div>
  );
}
