import React, { useState } from 'react';
import { getMoodLog, addMoodEntry } from '../utils/userData';

const MOOD_OPTIONS = [
  { value: 'Happy', label: '😊 Happy' },
  { value: 'Sad', label: '😢 Sad' },
  { value: 'Angry', label: '😠 Angry' },
  { value: 'Anxious', label: '😰 Anxious' },
  { value: 'Neutral', label: '😐 Neutral' },
  { value: 'Grateful', label: '🙏 Grateful' },
  { value: 'Excited', label: '🤩 Excited' },
  { value: 'Tired', label: '😴 Tired' },
  { value: 'Stressed', label: '😣 Stressed' },
  { value: 'Calm', label: '😌 Calm' }
];

export default function MoodEntryDropdown({ setMoodLog }) {
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleAddMood = () => {
    if (!selectedMood) {
      setError('Please select a mood.');
      return;
    }
    addMoodEntry(selectedMood, note.trim());
    setMoodLog(getMoodLog());
    setSelectedMood('');
    setNote('');
    setError('');
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <select
        value={selectedMood}
        onChange={e => setSelectedMood(e.target.value)}
        style={{ padding: 8, borderRadius: 8, border: '1px solid #b4e0fc', minWidth: 120 }}
      >
        <option value="">Select mood...</option>
        {MOOD_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <input
        type="text"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="(Optional) Add a note"
        style={{ padding: 8, borderRadius: 8, border: '1px solid #e6f2fb', minWidth: 180 }}
      />
      <button
        onClick={handleAddMood}
        style={{ padding: '8px 16px', background: '#53b6f5', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}
      >
        Add Mood
      </button>
      {error && <span style={{ color: 'red', marginLeft: 8 }}>{error}</span>}
    </div>
  );
}
