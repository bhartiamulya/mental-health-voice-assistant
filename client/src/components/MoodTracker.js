import React, { useState, useEffect } from 'react';
import { getMoodLog } from '../utils/userData';
import MoodChart from './MoodChart';
import MoodEntryDropdown from './MoodEntryDropdown';

const MoodTracker = () => {
  const [moodLog, setMoodLog] = useState([]);

  useEffect(() => {
    setMoodLog(getMoodLog());
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, var(--background-secondary) 0%, var(--background) 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: 'var(--space-lg)',
    }}>
      <div className="card" style={{
        marginTop: 'var(--space-2xl)',
        boxShadow: 'var(--shadow-xl)',
        borderRadius: 'var(--radius-2xl)',
        background: 'var(--surface)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          color: 'var(--primary-color)', 
          marginBottom: 'var(--space-lg)',
          fontSize: '2rem'
        }}>
          📊 Mood Tracker
        </h2>
        
        <div style={{ margin: '16px 0 8px 0', fontWeight: 600, fontSize: '1.1rem' }}>
          Log Your Mood
        </div>
        <MoodEntryDropdown setMoodLog={setMoodLog} />
        
        <div style={{ margin: '32px 0 16px 0', fontWeight: 600, fontSize: '1.1rem' }}>
          Mood Trend Chart
        </div>
        {moodLog.length < 2 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: 'var(--space-xl)', 
            color: 'var(--text-muted)',
            background: '#f4f4fa',
            borderRadius: '8px'
          }}>
            Log at least 2 moods to see your trend chart
          </div>
        ) : (
          <MoodChart moods={moodLog.slice(-15)} />
        )}
        
        <div style={{ margin: '32px 0 8px 0', fontWeight: 600, fontSize: '1.1rem' }}>
          Mood History
        </div>
        <div style={{ 
          maxHeight: 300, 
          overflowY: 'auto', 
          background: '#f9f9f9', 
          borderRadius: 8, 
          padding: 12 
        }}>
          {moodLog.length === 0 ? (
            <div style={{ color: '#888', textAlign: 'center', padding: 'var(--space-md)' }}>
              No mood entries yet. Start tracking your mood above!
            </div>
          ) : (
            moodLog.slice().reverse().map((entry, idx) => (
              <div key={idx} style={{ 
                padding: '10px', 
                marginBottom: '8px', 
                background: '#fff', 
                borderRadius: '6px',
                borderLeft: '4px solid var(--primary-color)'
              }}>
                <div style={{ fontWeight: 600, color: 'var(--primary-color)' }}>
                  {entry.mood}
                </div>
                {entry.note && (
                  <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '4px' }}>
                    {entry.note}
                  </div>
                )}
                <div style={{ fontSize: '0.85rem', color: '#999', marginTop: '4px' }}>
                  {new Date(entry.ts).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
