import React, { useState, useEffect, useRef } from 'react';
import { useVoice } from '../contexts/VoiceContext';

const BreathingExercise = () => {
  const { speak, cancelSpeech } = useVoice();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle, inhale, hold, exhale
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timerRef = useRef(null);
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      cancelSpeech();
    };
  }, [cancelSpeech]);

  // Handle breathing phases
  useEffect(() => {
    if (!isActive) return;

    const breathingCycle = async () => {
      // Inhale phase
      setPhase('inhale');
      await speak('Inhale deeply through your nose');
      
      for (let i = 1; i <= 4; i++) {
        setCount(i);
        await new Promise(resolve => timerRef.current = setTimeout(resolve, 1000));
      }
      
      // Hold phase
      setPhase('hold');
      await speak('Hold your breath');
      
      for (let i = 1; i <= 4; i++) {
        setCount(i);
        await new Promise(resolve => timerRef.current = setTimeout(resolve, 1000));
      }
      
      // Exhale phase
      setPhase('exhale');
      await speak('Exhale slowly through your mouth');
      
      for (let i = 1; i <= 6; i++) {
        setCount(i);
        await new Promise(resolve => timerRef.current = setTimeout(resolve, 1000));
      }
      
      setCycles(prev => prev + 1);
      
      // Continue if still active
      if (isActive && cycles < 5) {
        breathingCycle();
      } else {
        setIsActive(false);
        setPhase('idle');
        setCount(0);
        setCycles(0);
        speak('Breathing exercise complete. How do you feel?');
      }
    };
    
    if (phase === 'idle') {
      breathingCycle();
    }
  }, [isActive, phase, cycles, speak, cancelSpeech]);

  const startExercise = async () => {
    setIsActive(true);
    setCycles(0);
    await speak('Let\'s begin a breathing exercise to help you relax. Find a comfortable position.');
  };

  const stopExercise = () => {
    setIsActive(false);
    setPhase('idle');
    setCount(0);
    setCycles(0);
    cancelSpeech();
  };

  return (
    <div className="breathing-container card">
      <h2>Breathing Exercise</h2>
      
      <div 
        className={`breathing-circle ${phase === 'inhale' ? 'inhale' : phase === 'exhale' ? 'exhale' : ''}`}
      >
        {phase === 'idle' ? (
          'Breathe'
        ) : (
          <>
            {phase === 'inhale' && `Inhale: ${count}`}
            {phase === 'hold' && `Hold: ${count}`}
            {phase === 'exhale' && `Exhale: ${count}`}
          </>
        )}
      </div>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        {isActive ? (
          <>
            <p>Cycle: {cycles + 1} of 5</p>
            <button className="button" onClick={stopExercise}>
              Stop Exercise
            </button>
          </>
        ) : (
          <>
            <p>Take a moment to breathe and relax</p>
            <button className="button" onClick={startExercise}>
              Start Exercise
            </button>
          </>
        )}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h3>Instructions:</h3>
        <ol>
          <li>Inhale deeply through your nose for 4 seconds</li>
          <li>Hold your breath for 4 seconds</li>
          <li>Exhale slowly through your mouth for 6 seconds</li>
          <li>Repeat for 5 cycles</li>
        </ol>
      </div>
    </div>
  );
};

export default BreathingExercise;
