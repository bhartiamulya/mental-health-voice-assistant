import React from 'react';
import { useVoice } from '../contexts/VoiceContext';
import { useTheme } from '../contexts/ThemeContext';

const Settings = () => {
  // --- Data Export/Import Logic ---
  const handleExport = () => {
    const data = {
      mood: localStorage.getItem('mhva_mood_log'),
      plans: localStorage.getItem('mhva_coping_plans'),
      reminders: localStorage.getItem('mhva_reminders'),
      journal: localStorage.getItem('mhva_journal'),
      badges: localStorage.getItem('mhva_badges'),
      streak: localStorage.getItem('mhva_streak'),
      resources: localStorage.getItem('mhva_custom_resources'),
      settings: {
        persona: localStorage.getItem('mhva_persona'),
        mode: localStorage.getItem('mhva_mode'),
        tone: localStorage.getItem('mhva_tone'),
        length: localStorage.getItem('mhva_length'),
        contrast: localStorage.getItem('mhva_contrast'),
        fontSize: localStorage.getItem('mhva_fontsize'),
      }
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mhva_userdata.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      try {
        const data = JSON.parse(evt.target.result);
        if (!window.confirm('Importing will overwrite your current data. Continue?')) return;
        if (data.mood) localStorage.setItem('mhva_mood_log', data.mood);
        if (data.plans) localStorage.setItem('mhva_coping_plans', data.plans);
        if (data.reminders) localStorage.setItem('mhva_reminders', data.reminders);
        if (data.journal) localStorage.setItem('mhva_journal', data.journal);
        if (data.badges) localStorage.setItem('mhva_badges', data.badges);
        if (data.streak) localStorage.setItem('mhva_streak', data.streak);
        if (data.resources) localStorage.setItem('mhva_custom_resources', data.resources);
        if (data.settings) {
          Object.entries(data.settings).forEach(([k,v]) => {
            if (v !== null && v !== undefined) localStorage.setItem('mhva_' + k, v);
          });
        }
        alert('Data imported! Please refresh the page.');
      } catch {
        alert('Invalid file or format.');
      }
    };
    reader.readAsText(file);
  };

  const { 
    voices, 
    selectedVoice, 
    setSelectedVoice, 
    pitch, 
    setPitch, 
    rate, 
    setRate,
    speak
  } = useVoice();
  
  const { darkMode, toggleTheme } = useTheme();

  const handleVoiceChange = (e) => {
    const voiceIndex = e.target.value;
    const voice = voices[voiceIndex];
    setSelectedVoice(voice);
  };

  const handlePitchChange = (e) => {
    setPitch(parseFloat(e.target.value));
  };

  const handleRateChange = (e) => {
    setRate(parseFloat(e.target.value));
  };

  const testVoice = () => {
    speak('Hello, this is a test of your selected voice settings.');
  };

  const clearConversationHistory = () => {
    localStorage.removeItem('conversation');
    alert('Conversation history cleared');
  };

  // --- Customization state ---
  const [persona, setPersona] = React.useState(() => localStorage.getItem('mhva_persona') || 'companion');
  const [mode, setMode] = React.useState(() => localStorage.getItem('mhva_mode') || 'both');
  const [tone, setTone] = React.useState(() => localStorage.getItem('mhva_tone') || 'supportive');
  const [length, setLength] = React.useState(() => localStorage.getItem('mhva_length') || 'concise');
  const [contrast, setContrast] = React.useState(() => localStorage.getItem('mhva_contrast') === 'true');
  const [fontSize, setFontSize] = React.useState(() => localStorage.getItem('mhva_fontsize') || 'normal');
  React.useEffect(() => { localStorage.setItem('mhva_persona', persona); }, [persona]);
  React.useEffect(() => { localStorage.setItem('mhva_mode', mode); }, [mode]);
  React.useEffect(() => { localStorage.setItem('mhva_tone', tone); }, [tone]);
  React.useEffect(() => { localStorage.setItem('mhva_length', length); }, [length]);
  React.useEffect(() => { localStorage.setItem('mhva_contrast', contrast); }, [contrast]);
  React.useEffect(() => { localStorage.setItem('mhva_fontsize', fontSize); }, [fontSize]);

  return (
    <div className="card">
      <h2>Settings</h2>
      <div className="settings-form">
        <div className="form-group">
          <label>Conversation Style:</label>
          <select value={persona} onChange={e => setPersona(e.target.value)}>
            <option value="coach">Coach (motivational)</option>
            <option value="companion">Companion (friendly)</option>
            <option value="listener">Listener (empathetic)</option>
            <option value="advisor">Advisor (practical)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Assistant Mode:</label>
          <select value={mode} onChange={e => setMode(e.target.value)}>
            <option value="both">Mental Health + General LLM</option>
            <option value="mental">Mental Health Only</option>
            <option value="llm">General LLM Only</option>
          </select>
        </div>
        <div className="form-group">
          <label>Response Tone:</label>
          <select value={tone} onChange={e => setTone(e.target.value)}>
            <option value="supportive">Supportive</option>
            <option value="neutral">Neutral</option>
          </select>
        </div>
        <div className="form-group">
          <label>Response Length:</label>
          <select value={length} onChange={e => setLength(e.target.value)}>
            <option value="concise">Concise</option>
            <option value="detailed">Detailed</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="voice-select">Voice:</label>
          <select 
            id="voice-select" 
            onChange={handleVoiceChange}
            value={voices.findIndex(voice => selectedVoice && voice.voiceURI === selectedVoice.voiceURI)}
          >
            {voices.map((voice, index) => (
              <option key={index} value={index}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="pitch-range">Pitch: {pitch}</label>
          <input 
            type="range" 
            id="pitch-range" 
            min="0.5" 
            max="2" 
            step="0.1" 
            value={pitch} 
            onChange={handlePitchChange} 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="rate-range">Speed: {rate}</label>
          <input 
            type="range" 
            id="rate-range" 
            min="0.5" 
            max="2" 
            step="0.1" 
            value={rate} 
            onChange={handleRateChange} 
          />
        </div>
        
        {/* Dark Mode Toggle Only */}
        <div className="form-group theme-toggle">
          <label>Dark Mode:</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={darkMode} 
              onChange={toggleTheme} 
            />
            <span className="slider"></span>
          </label>
        </div>
        <div className="form-group">
          <label>Font Size:</label>
          <select value={fontSize} onChange={e => setFontSize(e.target.value)}>
            <option value="normal">Normal</option>
            <option value="large">Large</option>
            <option value="xlarge">Extra Large</option>
          </select>
        </div>
        
        <button className="button" onClick={testVoice}>
          Test Voice
        </button>

        {/* Data Export/Import */}
        <div style={{marginTop: 32}}>
          <button className="button" onClick={handleExport} style={{marginRight: 8}}>Export Data</button>
          <label className="button" style={{display:'inline-block',cursor:'pointer'}}>
            Import Data
            <input type="file" accept="application/json" style={{display:'none'}} onChange={handleImport} />
          </label>
        </div>
        
        <div className="form-group theme-toggle">
          <label>Dark Mode:</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={darkMode} 
              onChange={toggleTheme} 
            />
            <span className="slider"></span>
          </label>
        </div>
        
        <div style={{ marginTop: '30px' }}>
          <h3>Data & Privacy</h3>
          <p>All your data is stored locally on your device.</p>
          <button 
            className="button button-secondary" 
            onClick={clearConversationHistory}
            style={{ marginTop: '10px' }}
          >
            Clear Conversation History
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
