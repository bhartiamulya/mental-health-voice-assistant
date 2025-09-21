import React, { useState, useEffect, useRef } from 'react';
import { useVoice } from '../contexts/VoiceContext';
import { detectEmotion, summarizeRecentEmotion } from '../utils/emotionDetection';
import { generateResponse } from '../utils/responseGenerator';
import { FaMicrophone, FaStop, FaHistory, FaTrashAlt, FaSeedling } from 'react-icons/fa';
import PastConversations from './PastConversations';
import CopingPlans from './CopingPlans';

const VoiceAssistant = () => {
  // Modern gradient background instead of wood desk
  const backgroundStyle = {
    minHeight: '100vh',
    width: '100vw',
    background: 'linear-gradient(135deg, var(--background-secondary) 0%, var(--background) 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 'var(--space-lg)',
  };

  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening, 
    speak 
  } = useVoice();
  
  const [conversation, setConversation] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const conversationRef = useRef(null);
  const micButtonRef = useRef(null);
  const [isTouching, setIsTouching] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const [pastConversations, setPastConversations] = useState([]);
  const [showCoping, setShowCoping] = useState(false);

  // Load previous conversations from responseGenerator
  useEffect(() => {
    async function loadPast() {
      try {
        const mod = await import('../utils/responseGenerator');
        if (mod && mod.getPreviousConversationsRaw) {
          setPastConversations(mod.getPreviousConversationsRaw());
        }
      } catch (e) { /* ignore */ }
    }
    if (showPast) loadPast();
  }, [showPast]);

  const handleDeletePast = async (idx) => {
    try {
      const mod = await import('../utils/responseGenerator');
      if (mod && mod.deletePreviousConversation) {
        mod.deletePreviousConversation(idx);
        setPastConversations(mod.getPreviousConversationsRaw());
      }
    } catch (e) { /* ignore */ }
  };


  // Load conversation history from localStorage on mount
  useEffect(() => {
    const savedConversation = localStorage.getItem('conversation');
    if (savedConversation) {
      try {
        setConversation(JSON.parse(savedConversation));
      } catch (error) {
        console.error('Error parsing saved conversation:', error);
      }
    }
  }, []);

  // Save conversation to localStorage when it changes
  useEffect(() => {
    if (conversation.length > 0) {
      localStorage.setItem('conversation', JSON.stringify(conversation.slice(-20))); // Keep last 20 messages
    }
  }, [conversation]);

  // Scroll to bottom of conversation
  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
    }
  }, [conversation]);

  // Process transcript when speech recognition ends
  useEffect(() => {
    if (transcript && !isListening && !isProcessing) {
      handleUserInput(transcript);
    }
  }, [transcript, isListening]);

  // Handle user input
  const handleUserInput = async (input) => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    
    // Add user message to conversation
    const userMessage = { type: 'user', text: input };
    setConversation(prev => [...prev, userMessage]);
    
    // Detect emotion in user input
    const emotion = detectEmotion(input);

    // Summarize recent emotional trend
    let recentEmotionTrend = null;
    if (conversation.length > 0) {
      recentEmotionTrend = summarizeRecentEmotion(conversation);
    }

    // Generate response based on input, emotion, and emotional trend
    const responseText = await generateResponse(input, emotion, conversation, recentEmotionTrend);

    // Add assistant message to conversation
    const assistantMessage = { type: 'assistant', text: responseText };
    setConversation(prev => [...prev, assistantMessage]);

    // Speak the response
    await speak(responseText);

    setIsProcessing(false);

    // Automatically resume listening for real-time conversation
    if (!isListening && !isProcessing) {
      startListening();
    }
  };

  // Handle hold-to-talk functionality
  const handleTouchStart = () => {
    setIsTouching(true);
    startListening();
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
    stopListening();
  };

  const handleMouseDown = () => {
    if (!isTouching) { // Prevent duplicate events on touch devices
      startListening();
    }
  };

  const handleMouseUp = () => {
    if (!isTouching) { // Prevent duplicate events on touch devices
      stopListening();
    }
  };

  return (
    <div style={backgroundStyle}>
      <div className="card" style={{marginTop: 'var(--space-2xl)', boxShadow: 'var(--shadow-xl)', borderRadius: 'var(--radius-2xl)', background: 'var(--surface)'}}>
        {showCoping && (
          <div style={{margin: '1em 0'}}>
            <CopingPlans />
          </div>
        )}
        {showPast && (
          <div style={{margin: '1em 0'}}>
            <React.Suspense fallback={<div>Loading...</div>}>
              <PastConversations 
                pastConversations={pastConversations} 
                onDelete={handleDeletePast}
              />
            </React.Suspense>
          </div>
        )}
        <div style={{display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', margin: 'var(--space-lg) 0'}}>
          <button
            onClick={() => setShowCoping(s => !s)}
            className="button"
          >
            <FaSeedling />
            {showCoping ? 'Hide Coping Plans' : 'Coping Plans'}
          </button>
          <button
            onClick={() => setShowPast(s => !s)}
            className="button"
          >
            <FaHistory />
            {showPast ? 'Hide Past Conversations' : 'View Past Conversations'}
          </button>
          <button
            onClick={() => { setConversation([]); localStorage.removeItem('conversation'); }}
            className="button button-secondary"
          >
            <FaTrashAlt />
            Clear History
          </button>
        </div>
        <div 
          className="conversation-container" 
          ref={conversationRef}
        >
          {conversation.length === 0 ? (
            <div className="assistant-message">
              Hello! I'm your mental health voice assistant. How are you feeling today?
            </div>
          ) : (
            conversation.map((message, index) => (
              <div 
                key={index} 
                className={`message ${message.type}-message`}
              >
                {message.text}
              </div>
            ))
          )}
          {isListening && (
            <div className="user-message">
              Listening...
            </div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
          <button
            ref={micButtonRef}
            className={`microphone-button ${isListening ? 'listening' : ''}`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            disabled={isProcessing}
          >
            {isListening ? <FaStop /> : <FaMicrophone />}
          </button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 'var(--space-md)', color: 'var(--text-muted)' }}>
          {isListening ? 'Release to stop listening' : 'Hold to talk'}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
