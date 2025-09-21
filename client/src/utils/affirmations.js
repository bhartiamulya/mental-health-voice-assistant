/**
 * Affirmations utility for the Mental Health Voice Assistant
 * Provides positive affirmations based on different moods/needs
 */

// Affirmations categorized by mood/need
const affirmationsByMood = {
  general: [
    "I am worthy of love and respect.",
    "I believe in myself and my abilities.",
    "I am enough just as I am.",
    "I deserve happiness and peace.",
    "I am in control of my thoughts and emotions.",
    "I choose to focus on what I can control.",
    "Every day is a new opportunity.",
    "I am capable of overcoming challenges.",
    "I trust in my journey, even when it's difficult.",
    "I am growing and learning every day.",
    "My potential is limitless.",
    "I am resilient and strong.",
    "I am worthy of my dreams and goals.",
    "I am creating the life I want to live.",
    "I am grateful for this moment."
  ],
  
  anxiety: [
    "I am safe in this moment.",
    "This feeling will pass.",
    "I can handle whatever comes my way.",
    "I am in control of my breathing.",
    "I release all tension from my body.",
    "I choose calm over worry.",
    "My anxiety does not define me.",
    "I am stronger than my fears.",
    "I focus on what I can control.",
    "I am grounded and centered.",
    "I trust in my ability to overcome challenges.",
    "Each breath brings me peace.",
    "I am learning to let go of what I cannot control.",
    "I am patient with myself during difficult moments.",
    "I have overcome anxiety before, and I can do it again."
  ],
  
  sadness: [
    "It's okay to feel sad sometimes.",
    "My feelings are valid, but they will pass.",
    "I am gentle with myself during difficult times.",
    "I allow myself to feel and heal.",
    "I am not alone in my struggles.",
    "Better days are ahead.",
    "I am stronger than I feel right now.",
    "I give myself permission to rest and recover.",
    "I am worthy of happiness, even when I feel sad.",
    "I trust that this difficult time will pass.",
    "I focus on small moments of joy.",
    "I am learning from this experience.",
    "I embrace all of my emotions with compassion.",
    "I will be kind to myself today.",
    "I acknowledge my pain without judgment."
  ],
  
  stress: [
    "I release the tension in my body.",
    "I am calm and centered despite what's happening around me.",
    "I choose how I respond to stressful situations.",
    "I take things one step at a time.",
    "I am allowed to take breaks when I need them.",
    "I breathe in peace and breathe out stress.",
    "I let go of what I cannot control.",
    "I am doing the best I can with what I have.",
    "My worth is not measured by my productivity.",
    "I give myself permission to slow down.",
    "I trust in my ability to handle challenges.",
    "I focus on solutions, not problems.",
    "I am resilient in the face of stress.",
    "I create calm within myself.",
    "I am in charge of my own well-being."
  ],
  
  confidence: [
    "I believe in myself and my abilities.",
    "I am capable and competent.",
    "I trust my decisions.",
    "I am worthy of success.",
    "I embrace challenges as opportunities to grow.",
    "I speak with confidence and clarity.",
    "I am proud of my achievements, big and small.",
    "I am becoming more confident every day.",
    "I have unique gifts to offer the world.",
    "I am deserving of respect and recognition.",
    "I stand tall in my own power.",
    "I am not defined by my mistakes or failures.",
    "I have the courage to be myself.",
    "I am comfortable in my own skin.",
    "I value my own opinion and voice."
  ],
  
  gratitude: [
    "I am thankful for the blessings in my life.",
    "I appreciate the small joys in each day.",
    "I am grateful for my body and all it does for me.",
    "I notice and appreciate the beauty around me.",
    "I am thankful for the people who support me.",
    "I find joy in the simple things.",
    "I appreciate my own strength and resilience.",
    "I am grateful for the lessons I've learned.",
    "I recognize the abundance in my life.",
    "I appreciate my journey, including its challenges.",
    "I am thankful for this moment exactly as it is.",
    "I express gratitude for new opportunities.",
    "I acknowledge the good in my life.",
    "I am grateful for my unique gifts and talents.",
    "I appreciate how far I've come."
  ]
};

/**
 * Gets affirmations for a specific mood
 * @param {string} mood - The mood to get affirmations for
 * @returns {Array} - Array of affirmation strings
 */
export const getAffirmationsForMood = (mood) => {
  // Return affirmations for the specified mood, or general affirmations if mood not found
  return affirmationsByMood[mood] || affirmationsByMood.general;
};

/**
 * Gets a random affirmation for a specific mood
 * @param {string} mood - The mood to get an affirmation for
 * @returns {string} - A single affirmation string
 */
export const getRandomAffirmation = (mood) => {
  const affirmations = getAffirmationsForMood(mood);
  const randomIndex = Math.floor(Math.random() * affirmations.length);
  return affirmations[randomIndex];
};
