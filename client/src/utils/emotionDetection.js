/**
 * Emotion detection utility that works completely offline
 * Uses keyword/phrase matching to detect emotions in text
 */

// Emotion keywords dictionary
const emotionKeywords = {
  sadness: [
    'sad', 'depressed', 'unhappy', 'miserable', 'down', 'blue', 'gloomy',
    'heartbroken', 'grief', 'hopeless', 'disappointed', 'upset', 'crying',
    'tears', 'lonely', 'alone', 'abandoned', 'rejected', 'hurt', 'pain',
    'suffering', 'despair', 'lost', 'empty', 'numb', 'worthless'
  ],
  
  anxiety: [
    'anxious', 'worried', 'nervous', 'stressed', 'tense', 'afraid', 'scared',
    'fearful', 'panicked', 'panic', 'terror', 'dread', 'uneasy', 'restless',
    'jittery', 'on edge', 'apprehensive', 'concerned', 'troubled', 'distressed',
    'overwhelmed', 'freaking out', 'can\'t breathe', 'heart racing', 'sweating',
    'trembling', 'shaking', 'dizzy', 'faint', 'nauseous'
  ],
  
  anger: [
    'angry', 'mad', 'furious', 'outraged', 'irritated', 'annoyed', 'frustrated',
    'enraged', 'hostile', 'bitter', 'resentful', 'hate', 'dislike', 'disgusted',
    'fed up', 'had enough', 'ticked off', 'pissed', 'livid', 'seething',
    'fuming', 'infuriated', 'aggravated', 'provoked', 'offended'
  ],
  
  positivity: [
    'happy', 'glad', 'joyful', 'delighted', 'pleased', 'content', 'satisfied',
    'cheerful', 'excited', 'thrilled', 'elated', 'ecstatic', 'euphoric', 'good',
    'great', 'wonderful', 'fantastic', 'terrific', 'awesome', 'amazing',
    'excellent', 'superb', 'pleasant', 'grateful', 'thankful', 'blessed',
    'optimistic', 'hopeful', 'encouraged', 'motivated', 'inspired', 'proud',
    'confident', 'strong', 'brave', 'peaceful', 'calm', 'relaxed', 'serene',
    'tranquil', 'love', 'loving', 'loved', 'appreciated', 'valued'
  ],
  
  neutral: [
    'okay', 'ok', 'fine', 'alright', 'so-so', 'average', 'moderate', 'fair',
    'neutral', 'indifferent', 'ambivalent', 'undecided', 'uncertain', 'unsure',
    'normal', 'usual', 'regular', 'standard', 'typical', 'common', 'ordinary'
  ]
};

/**
 * Detects emotion in text based on keyword matching
 * @param {string} text - The text to analyze
 * @returns {string} - The detected emotion
 */
export const detectEmotion = (text) => {
  if (!text) return 'neutral';
  
  const lowercaseText = text.toLowerCase();
  
  // Count occurrences of emotion keywords
  const emotionCounts = {
    sadness: 0,
    anxiety: 0,
    anger: 0,
    positivity: 0,
    neutral: 0
  };
  
  // Check for each emotion's keywords
  Object.keys(emotionKeywords).forEach(emotion => {
    emotionKeywords[emotion].forEach(keyword => {
      // Check if the keyword is present as a whole word
      const regex = new RegExp(`\\b${keyword}\\b`, 'i');
      if (regex.test(lowercaseText)) {
        emotionCounts[emotion]++;
      }
    });
  });
  
  // Find the emotion with the highest count
  let dominantEmotion = 'neutral';
  let maxCount = 0;
  
  Object.keys(emotionCounts).forEach(emotion => {
    if (emotionCounts[emotion] > maxCount) {
      maxCount = emotionCounts[emotion];
      dominantEmotion = emotion;
    }
  });
  
  // If no emotion is detected or counts are equal, return neutral
  return dominantEmotion;
};

/**
 * Gets the intensity of an emotion based on keyword frequency
 * @param {string} text - The text to analyze
 * @param {string} emotion - The emotion to check intensity for
 * @returns {number} - Intensity score from 0 to 1
 */
export const getEmotionIntensity = (text, emotion) => {
  if (!text || !emotionKeywords[emotion]) return 0;
  
  const lowercaseText = text.toLowerCase();
  let count = 0;
  
  emotionKeywords[emotion].forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'i');
    if (regex.test(lowercaseText)) {
      count++;
    }
  });
  
  // Normalize to a 0-1 scale
  const maxPossible = Math.min(emotionKeywords[emotion].length, 10);
  return Math.min(count / maxPossible, 1);
};

/**
 * Checks if text contains suicidal or crisis indicators
 * @param {string} text - The text to analyze
 * @returns {boolean} - True if crisis indicators are found
 */
export const detectCrisis = (text) => {
  if (!text) return false;
  
  const lowercaseText = text.toLowerCase();
  const crisisKeywords = [
    'suicide', 'kill myself', 'end my life', 'take my life', 'die', 'death',
    "don't want to live", 'no reason to live', 'better off dead', 'hurt myself',
    'self harm', 'cut myself', 'overdose'
  ];
  return crisisKeywords.some(keyword => lowercaseText.includes(keyword));
};

/**
 * Summarizes the user's recent emotional trend from conversation history
 * @param {Array} conversationHistory - Array of conversation messages
 * @param {number} lookback - Number of recent user messages to consider
 * @returns {string|null} - The most frequent recent emotion, or null if not enough data
 */
export function summarizeRecentEmotion(conversationHistory, lookback = 5) {
  const emotionCounts = {};
  let userMessages = conversationHistory.filter(msg => msg.type === 'user').slice(-lookback);
  if (userMessages.length === 0) return null;
  userMessages.forEach(msg => {
    const emotion = detectEmotion(msg.text);
    if (!emotionCounts[emotion]) emotionCounts[emotion] = 0;
    emotionCounts[emotion]++;
  });
  // Find the most common emotion
  let maxEmotion = null, maxCount = 0;
  for (const [emotion, count] of Object.entries(emotionCounts)) {
    if (count > maxCount) {
      maxCount = count;
      maxEmotion = emotion;
    }
  }
  return maxEmotion;
}
