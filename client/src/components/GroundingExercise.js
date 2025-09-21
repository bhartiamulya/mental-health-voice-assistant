import React, { useState, useEffect, useRef } from 'react';
import { useVoice } from '../contexts/VoiceContext';

const GroundingExercise = () => {
  const { speak, cancelSpeech } = useVoice();
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const timerRef = useRef(null);

  // Grounding steps (5-4-3-2-1 technique)
  const steps = [
    {
      title: '5 Things You Can See',
      instruction: 'Look around and name 5 things you can see around you.',
      duration: 15000
    },
    {
      title: '4 Things You Can Touch',
      instruction: 'Notice 4 things you can physically feel or touch.',
      duration: 15000
    },
    {
      title: '3 Things You Can Hear',
      instruction: 'Listen for 3 sounds you can hear right now.',
      duration: 15000
    },
    {
      title: '2 Things You Can Smell',
      instruction: 'Notice 2 scents you can smell, or recall 2 favorite smells.',
      duration: 15000
    },
    {
      title: '1 Thing You Can Taste',
      instruction: 'Notice 1 thing you can taste right now, or name a favorite taste.',
      duration: 15000
    }
  ];

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      cancelSpeech();
    };
  }, [cancelSpeech]);

  // Handle step progression
  useEffect(() => {
    if (!isActive) return;

    const progressExercise = async () => {
      if (currentStep < steps.length) {
        const step = steps[currentStep];
        await speak(step.title + '. ' + step.instruction);
        
        // Wait for the specified duration before moving to next step
        timerRef.current = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, step.duration);
      } else {
        // Exercise complete
        await speak('Grounding exercise complete. How do you feel now?');
        setIsActive(false);
        setCurrentStep(0);
      }
    };

    progressExercise();
  }, [isActive, currentStep, speak, cancelSpeech, steps]);

  const startExercise = async () => {
    setIsActive(true);
    setCurrentStep(0);
    await speak('Let\'s begin the 5-4-3-2-1 grounding exercise to help you feel present and calm.');
  };

  const stopExercise = () => {
    setIsActive(false);
    setCurrentStep(0);
    cancelSpeech();
  };

  return (
    <div className="grounding-container card">
      <h2>5-4-3-2-1 Grounding Exercise</h2>
      
      <div style={{ marginTop: '20px', width: '100%' }}>
        {steps.map((step, index) => (
          <div 
            key={index}
            className={`grounding-step ${currentStep === index && isActive ? 'active' : ''}`}
          >
            <h3>{step.title}</h3>
            <p>{step.instruction}</p>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        {isActive ? (
          <>
            <p>Step {currentStep + 1} of 5</p>
            <button className="button" onClick={stopExercise}>
              Stop Exercise
            </button>
          </>
        ) : (
          <>
            <p>This exercise helps bring you back to the present moment</p>
            <button className="button" onClick={startExercise}>
              Start Exercise
            </button>
          </>
        )}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h3>About this exercise:</h3>
        <p>
          The 5-4-3-2-1 technique is a grounding exercise that can help you 
          manage anxiety, stress, and intrusive thoughts by focusing on your 
          senses and the present moment.
        </p>
      </div>
    </div>
  );
};

export default GroundingExercise;
