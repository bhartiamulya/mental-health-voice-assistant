import React, { useState, useEffect } from 'react';
import { useVoice } from '../contexts/VoiceContext';
import { getAffirmationsForMood } from '../utils/affirmations';

const Affirmations = () => {
  const { speak, cancelSpeech } = useVoice();
  const [mood, setMood] = useState('general');
  const [affirmations, setAffirmations] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Moods for affirmations
  const moods = [
    { id: 'general', label: 'General' },
    { id: 'anxiety', label: 'Anxiety' },
    { id: 'sadness', label: 'Sadness' },
    { id: 'stress', label: 'Stress' },
    { id: 'confidence', label: 'Confidence' },
    { id: 'gratitude', label: 'Gratitude' }
  ];

  // Update affirmations when mood changes
  useEffect(() => {
    const newAffirmations = getAffirmationsForMood(mood);
    setAffirmations(newAffirmations);
    setCurrentIndex(0);
  }, [mood]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, [cancelSpeech]);

  // Handle playing affirmations
  useEffect(() => {
    if (!isPlaying) return;

    let isMounted = true;

    const playAffirmation = async () => {
      if (!isMounted || !isPlaying || !affirmations.length) return;
      
      await speak(affirmations[currentIndex]);
      
      if (isMounted && isPlaying) {
        // Move to next affirmation
        setCurrentIndex(prevIndex => {
          const nextIndex = prevIndex + 1;
          return nextIndex >= affirmations.length ? 0 : nextIndex;
        });
      }
    };

    playAffirmation();

    return () => {
      isMounted = false;
    };
  }, [isPlaying, currentIndex, affirmations, speak]);

  const handleMoodChange = (e) => {
    setMood(e.target.value);
    setIsPlaying(false);
    cancelSpeech();
  };

  const togglePlay = () => {
    if (isPlaying) {
      cancelSpeech();
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    cancelSpeech();
    setCurrentIndex(prevIndex => {
      const nextIndex = prevIndex + 1;
      return nextIndex >= affirmations.length ? 0 : nextIndex;
    });
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const playPrevious = () => {
    cancelSpeech();
    setCurrentIndex(prevIndex => {
      const prevAffirmationIndex = prevIndex - 1;
      return prevAffirmationIndex < 0 ? affirmations.length - 1 : prevAffirmationIndex;
    });
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  return (
    <div className="affirmations-container card">
      <h2>Positive Affirmations</h2>
      
      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <label htmlFor="mood-select">Choose affirmations for:</label>
        <select 
          id="mood-select" 
          value={mood} 
          onChange={handleMoodChange}
          style={{ 
            marginLeft: '10px', 
            padding: '8px', 
            borderRadius: '5px',
            border: '1px solid var(--primary-color)'
          }}
        >
          {moods.map(moodOption => (
            <option key={moodOption.id} value={moodOption.id}>
              {moodOption.label}
            </option>
          ))}
        </select>
      </div>
      
      {affirmations.length > 0 && (
        <div className="affirmation-card">
          <p>{affirmations[currentIndex]}</p>
          <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            {currentIndex + 1} of {affirmations.length}
          </p>
        </div>
      )}
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '15px', 
        marginTop: '20px' 
      }}>
        <button 
          className="button button-secondary" 
          onClick={playPrevious}
        >
          Previous
        </button>
        <button 
          className="button" 
          onClick={togglePlay}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button 
          className="button button-secondary" 
          onClick={playNext}
        >
          Next
        </button>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h3>About Affirmations:</h3>
        <p>
          Positive affirmations can help reshape negative thought patterns and 
          promote a more positive mindset. Regular practice can improve self-esteem 
          and reduce stress and anxiety.
        </p>
      </div>
    </div>
  );
};

export default Affirmations;
