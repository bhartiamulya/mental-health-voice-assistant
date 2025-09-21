import React, { createContext, useState, useEffect, useContext } from 'react';

const VoiceContext = createContext();

export const useVoice = () => useContext(VoiceContext);

export const VoiceContextProvider = ({ children }) => {
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [pitch, setPitch] = useState(1);
  const [rate, setRate] = useState(1);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [speechSynthesis, setSpeechSynthesis] = useState(null);

  // Initialize Web Speech API
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Initialize speech recognition
      if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognitionInstance = new SpeechRecognition();
        recognitionInstance.continuous = false;
        recognitionInstance.interimResults = false;
        recognitionInstance.lang = 'en-US';

        recognitionInstance.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setTranscript(transcript);
        };

        recognitionInstance.onend = () => {
          setIsListening(false);
        };

        setRecognition(recognitionInstance);
      } else {
        console.error('Speech recognition not supported in this browser');
      }

      // Initialize speech synthesis
      if ('speechSynthesis' in window) {
        setSpeechSynthesis(window.speechSynthesis);
        
        // Get available voices
        const loadVoices = () => {
          const availableVoices = window.speechSynthesis.getVoices();
          if (availableVoices.length > 0) {
            setVoices(availableVoices);
            // Set default voice (first English voice or first available)
            const defaultVoice = availableVoices.find(voice => voice.lang.includes('en-')) || availableVoices[0];
            setSelectedVoice(defaultVoice);
          }
        };

        // Chrome loads voices asynchronously
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = loadVoices;
        }
        
        loadVoices();
      } else {
        console.error('Speech synthesis not supported in this browser');
      }
    }

    // Cleanup
    return () => {
      if (recognition) {
        recognition.abort();
      }
      if (speechSynthesis) {
        speechSynthesis.cancel();
      }
    };
  }, []);

  // Start listening
  const startListening = () => {
    if (recognition) {
      try {
        recognition.start();
        setIsListening(true);
        setTranscript('');
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  };

  // Stop listening
  const stopListening = () => {
    if (recognition) {
      try {
        recognition.stop();
        setIsListening(false);
      } catch (error) {
        console.error('Error stopping speech recognition:', error);
      }
    }
  };

  // Speak text
  const speak = (text) => {
    if (speechSynthesis) {
      // Cancel any ongoing speech
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.pitch = pitch;
      utterance.rate = rate;

      speechSynthesis.speak(utterance);
      
      return new Promise((resolve) => {
        utterance.onend = resolve;
      });
    } else {
      return Promise.resolve();
    }
  };

  // Cancel speech
  const cancelSpeech = () => {
    if (speechSynthesis) {
      speechSynthesis.cancel();
    }
  };

  return (
    <VoiceContext.Provider
      value={{
        voices,
        selectedVoice,
        setSelectedVoice,
        pitch,
        setPitch,
        rate,
        setRate,
        isListening,
        transcript,
        startListening,
        stopListening,
        speak,
        cancelSpeech
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

export default VoiceContext;
