import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import VoiceAssistant from './components/VoiceAssistant';
import BreathingExercise from './components/BreathingExercise';
import GroundingExercise from './components/GroundingExercise';
import Affirmations from './components/Affirmations';
import Settings from './components/Settings';
import JournalPage from './components/JournalPage';
import MoodTracker from './components/MoodTracker';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { VoiceContextProvider } from './contexts/VoiceContext';
import { ThemeContextProvider } from './contexts/ThemeContext';
import {
  FaMicrophone,
  FaBrain,
  FaWind,
  FaTree,
  FaHeart,
  FaCog,
  FaTrashAlt,
  FaHistory,
  FaSeedling,
  FaBook,
  FaChartLine
} from 'react-icons/fa';

function App() {
  const [activeComponent, setActiveComponent] = useState('assistant');
  
  return (
    <ThemeContextProvider>
      <VoiceContextProvider>
        <Router>
          <Routes>
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/*" element={
              <div className={`app-container${localStorage.getItem('mhva_contrast') === 'true' ? ' high-contrast' : ''}${localStorage.getItem('mhva_fontsize') === 'large' ? ' font-large' : ''}${localStorage.getItem('mhva_fontsize') === 'xlarge' ? ' font-xlarge' : ''}`}>
                <header>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                    <FaBrain style={{ fontSize: '2rem', color: 'var(--primary-color)' }} />
                    <h1 className="gradient-text">Mental Health Assistant</h1>
                  </div>
                  <nav>
                    <button 
                      className={activeComponent === 'assistant' ? 'active' : ''} 
                      onClick={() => setActiveComponent('assistant')}
                    >
                      <FaMicrophone style={{ marginRight: 'var(--space-xs)' }} />
                      Assistant
                    </button>
                    <button 
                      className={activeComponent === 'breathing' ? 'active' : ''} 
                      onClick={() => setActiveComponent('breathing')}
                    >
                      <FaWind style={{ marginRight: 'var(--space-xs)' }} />
                      Breathing
                    </button>
                    <button 
                      className={activeComponent === 'grounding' ? 'active' : ''} 
                      onClick={() => setActiveComponent('grounding')}
                    >
                      <FaTree style={{ marginRight: 'var(--space-xs)' }} />
                      Grounding
                    </button>
                    <button 
                      className={activeComponent === 'affirmations' ? 'active' : ''} 
                      onClick={() => setActiveComponent('affirmations')}
                    >
                      <FaHeart style={{ marginRight: 'var(--space-xs)' }} />
                      Affirmations
                    </button>
                    <button 
                      className={activeComponent === 'moodtracker' ? 'active' : ''} 
                      onClick={() => setActiveComponent('moodtracker')}
                    >
                      <FaChartLine style={{ marginRight: 'var(--space-xs)' }} />
                      Mood Tracker
                    </button>
                    <button 
                      className={activeComponent === 'journal' ? 'active' : ''} 
                      onClick={() => setActiveComponent('journal')}
                    >
                      <FaBook style={{ marginRight: 'var(--space-xs)' }} />
                      Journal
                    </button>
                    <button 
                      className={activeComponent === 'settings' ? 'active' : ''} 
                      onClick={() => setActiveComponent('settings')}
                    >
                      <FaCog style={{ marginRight: 'var(--space-xs)' }} />
                      Settings
                    </button>
                  </nav>
                </header>
                <main>
                  {activeComponent === 'assistant' && <VoiceAssistant />}
                  {activeComponent === 'breathing' && <BreathingExercise />}
                  {activeComponent === 'grounding' && <GroundingExercise />}
                  {activeComponent === 'affirmations' && <Affirmations />}
                  {activeComponent === 'moodtracker' && <MoodTracker />}
                  {activeComponent === 'journal' && <JournalPage />}
                  {activeComponent === 'settings' && <Settings />}
                </main>
                <footer>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-sm)' }}>
                    <FaSeedling style={{ color: 'var(--secondary-color)' }} />
                    <p>Mental Health Assistant - Your AI Companion for Wellness</p>
                  </div>
                </footer>
              </div>
            } />
          </Routes>
        </Router>
      </VoiceContextProvider>
    </ThemeContextProvider>
  );
}

export default App;
