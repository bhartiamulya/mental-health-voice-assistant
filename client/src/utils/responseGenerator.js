/**
 * Response generator utility that works completely offline
 * Generates contextual, empathetic responses based on user input and detected emotion
 */

import { detectCrisis, detectEmotion, summarizeRecentEmotion } from './emotionDetection';
import { queryLLM } from './llm';

// Response templates for different emotions
const responseTemplates = {
  sadness: [
    "I'm sorry you're feeling down. It's okay to feel sad sometimes. Would you like to talk about what happened in more detail?",
    "I hear that you're feeling sad. Sometimes writing down your thoughts or talking about them can help. Would you like to try that now?",
    "It sounds like you're going through a difficult time. If you feel comfortable, can you share what led up to this? Maybe we can work through it together.",
    "I'm here for you during this tough time. Would a breathing exercise or a short walk help you clear your mind?",
    "Sadness is a natural emotion. If you want, we can try a gratitude exercise or list a few things that have helped you feel better before.",
    "I understand you're feeling low right now. Would you like to try some positive affirmations or listen to calming music?",
    "It's brave of you to share your feelings. Is there a friend or family member you trust that you could reach out to for support?",
    "I'm sorry you're feeling sad. Would focusing on the present moment help? We could try a grounding exercise or a short mindfulness activity.",
    "If you're comfortable, can you tell me what you need most right now? Sometimes asking for help is the strongest thing you can do.",
    "Remember, feeling sad doesn't mean you're alone. If you'd like, I can suggest some self-care activities or just listen."
  ],
  
  anxiety: [
    "I notice you seem anxious. Let's take a deep breath together. Would you like to try a short breathing exercise right now?",
    "Anxiety can be overwhelming. Sometimes it helps to name what you're feeling or write it down. Would you like to talk about what's making you anxious?",
    "It sounds like you're feeling anxious. Can you identify a specific worry or thought that's on your mind? We can work through it step by step.",
    "When anxiety rises, grounding yourself can help. Would you like to try the 5-4-3-2-1 technique or perhaps a visualization exercise?",
    "I hear that you're feeling anxious. What's one small thing you can control or do for yourself right now?",
    "Anxiety is your body's natural response to stress. Would focusing on your breathing or stretching help you feel more at ease?",
    "It's okay to feel anxious. If you want, we can talk about coping strategies that have helped you in the past.",
    "I understand anxiety can be difficult. Would you like to try a calming exercise or listen to a guided meditation?",
    "Would you like to share what triggered your anxiety? Sometimes talking about it can make it feel less overwhelming.",
    "If your mind is racing, maybe we can slow things down together. Would you like to focus on your senses or do a quick mindfulness check-in?"
  ],
  
  anger: [
    "I can hear that you're feeling frustrated. It's okay to feel angry sometimes. Would you like to talk about what made you feel this way?",
    "It sounds like you're upset. Sometimes expressing your anger through words, art, or movement can help. Would you like to try that?",
    "Anger is a natural response. Taking deep breaths or stepping away from the situation can help manage these feelings. Would you like to try a quick breathing exercise?",
    "I understand you're feeling angry. Would a moment of mindfulness or a grounding exercise help you regain calm?",
    "It's okay to feel upset. If you want, we can explore healthy ways to express your feelings or create a plan to address what's bothering you.",
    "I hear your frustration. Sometimes taking a step back or talking to someone you trust can give you perspective. Would you like to discuss your options?",
    "When we're angry, our bodies can feel tense. Would a physical activity, like stretching or a short walk, help release some tension?",
    "I understand you're feeling angry. Would talking through the situation or writing down your thoughts help you process it?",
    "If you're comfortable, can you share what you think would help you feel better right now?",
    "Remember, anger is a valid emotion. If you need, I can suggest some calming strategies or just listen."
  ],
  
  positivity: [
    "I'm glad to hear you're feeling good! What's been going well for you? Let's celebrate your achievements, no matter how small.",
    "It's wonderful that you're feeling positive. Would you like to build on this with some affirmations or gratitude journaling?",
    "I'm happy that you're in good spirits. Is there something specific that's making you feel this way? Sharing your joy can make it even stronger!",
    "That's great to hear! Positive emotions are worth savoring. What's bringing you joy right now, and how can you keep that feeling going?",
    "I'm glad you're feeling well. Would you like to practice gratitude or set a positive intention for the rest of your day?",
    "It's wonderful to hear you're doing well. How can we maintain this positive energy? Maybe you can share your happiness with someone else today.",
    "I'm happy you're feeling good. Would you like to set an intention or plan something enjoyable for yourself?",
    "That's great! Positive moments are worth celebrating. Would you like to reflect on what's going well or think of ways to keep this momentum?",
    "If you want, you can write down three things you're grateful for right now. It's a great way to boost positivity.",
    "Keep up the good vibes! Is there a song, activity, or person that helps you stay in this positive space?"
  ],
  
  neutral: [
    "How are you feeling today? Is there anything on your mind that you'd like to talk about?",
    "Is there something specific you'd like to discuss or work through together?",
    "How can I support you right now? We could try a breathing exercise, affirmations, or just chat.",
    "What's on your mind today? I'm here to listen and support you in any way you need.",
    "Would you like to check in with your emotions? Sometimes naming what we're feeling is the first step to feeling better.",
    "How are you doing in this moment? If you'd like, we can explore some mindfulness or grounding techniques.",
    "Is there anything specific you'd like to focus on today, or any goal you want to set for yourself?",
    "I'm here to support you. Would you like to try a grounding exercise, talk about your day, or just share how you're feeling?",
    "If you're not sure how you feel, that's okay too. We can just talk or try an activity together.",
    "Let me know how I can best help you right now."
  ],
  
  crisis: [
    "I'm concerned about what you've shared. Remember that you're not alone, and help is available.",
    "Thank you for telling me how you're feeling. It's important to reach out to a mental health professional who can provide proper support.",
    "I hear that you're in a lot of pain right now. Please consider calling a crisis helpline where trained professionals can help.",
    "What you're going through sounds really difficult. Please consider reaching out to someone you trust or a professional who can help.",
    "I understand things feel overwhelming right now. Please remember that these feelings can change with proper support.",
    "I'm sorry you're feeling this way. Please consider talking to someone you trust or a mental health professional about these thoughts.",
    "These feelings are temporary, even though they might not feel like it right now. Please reach out to someone who can help.",
    "You deserve support during this difficult time. Please consider reaching out to a crisis helpline or a trusted person in your life."
  ]
};

// Crisis resources to provide
const crisisResources = [
  "National Suicide Prevention Lifeline: 988 or 1-800-273-8255",
  "Crisis Text Line: Text HOME to 741741",
  "Please consider reaching out to a mental health professional or trusted person.",
  "If you're in immediate danger, please call emergency services (911)."
];

// Conversation starters for when there's no context
const conversationStarters = [
  "How are you feeling today?",
  "Is there something specific on your mind?",
  "Would you like to try a breathing exercise?",
  "Would you like to hear some positive affirmations?",
  "How can I support you today?",
  "Would a grounding exercise help you feel more present?",
  "Is there a particular emotion you're experiencing right now?",
  "What's one small thing you could do to take care of yourself today?"
];

// Follow-up questions to encourage conversation
const followUpQuestions = [
  "How does that make you feel?",
  "Would you like to tell me more about that?",
  "How long have you been feeling this way?",
  "Is there something specific that triggered these feelings?",
  "What would help you feel better right now?",
  "Have you tried any coping strategies that have helped in the past?",
  "Is there someone in your life you could reach out to for support?",
  "Would it help to focus on something positive right now?"
];

/**
 * Generates a response based on user input and detected emotion
 * @param {string} input - User's input text
 * @param {string} emotion - Detected emotion
 * @param {Array} conversationHistory - Previous conversation messages
 * @param {string|null} recentEmotionTrend - The most frequent recent emotion (optional)
 * @returns {string} - Generated response
 */
// Scenario-specific advice layer
const scenarioAdvice = [
  {
    matcher: input => /dad.*(hit|beat|hurt|abuse|abused|scared)|mom.*(hit|beat|hurt|abuse|abused|scared)|parent.*(hit|beat|hurt|abuse|abused|scared)|someone.*(hit|beat|hurt|abuse|abused|scared)|family.*(hit|beat|hurt|abuse|abused|scared)/i.test(input),
    reply: input => "I'm really sorry you're experiencing this. No one deserves to be hurt or feel unsafe. If you feel comfortable, please consider reaching out to a trusted adult, counselor, or helpline for support. Your safety and well-being are very important. If you need, I can provide resources or help you think through your next steps."
  },
  {
    matcher: input => /lost.*money|money.*lost|lost.*wallet|wallet.*lost|left.*money|money.*left/i.test(input),
    reply: input => "Oh, I'm sorry to hear you lost your money. Do you remember where you last had it, or the places you visited before you noticed it was missing? Sometimes retracing your steps or checking with people or places you visited can help. Don't be too hard on yourself—these things happen to everyone."
  },
  {
    matcher: input => /failed.*exam|exam.*failed|didn't pass|did not pass|flunked/i.test(input),
    reply: input => "I'm really sorry about your exam. Remember, one setback doesn't define your abilities or your future. Is there something you learned from this experience that you can use next time? If you want, we can talk about how you're feeling or make a plan for moving forward."
  },
  {
    matcher: input => /don't know what to do|feel lost|confused|no idea what to do/i.test(input),
    reply: input => "It sounds like you're feeling a bit lost or uncertain right now. That's completely normal, and you're not alone. Would you like to talk through your options or break things down into smaller steps? Sometimes just talking it out can help bring clarity."
  }
  // Add more scenarios as needed
];

// --- Realism Enhancements ---
// Human-like openers and closers
const responseOpeners = [
  "Hey,",
  "You know,",
  "Honestly,",
  "I'm here for you.",
  "Just between us,",
  "To be real with you,",
  "I want you to know,"
];
const responseClosers = [
  "Let me know how you're feeling.",
  "I'm always here to listen.",
  "Take your time, I'm not going anywhere.",
  "Whenever you're ready to talk more, I'm here.",
  "You matter, and I'm glad you're here.",
  "Remember, you're not alone in this."
];
// Topic-aware elaboration for deeper, on-topic conversation
function topicElaboration(input) {
  const topics = [
    { key: /relationship|partner|boyfriend|girlfriend|spouse|husband|wife/i, 
      text: "Relationships can be complex, and it's normal to feel unsure about the best way to communicate. If you're worried about timing or how to approach your partner, maybe consider sending a gentle message first or letting them know you'd like to talk when they're free. Would you like to discuss ways to approach this together?" },
    { key: /meeting|busy|call|talk/i, 
      text: "It's understandable to feel hesitant about reaching out if someone might be busy. Sometimes, letting them know you'd like to talk when they're available can help take the pressure off. Would you like to explore ways to communicate your needs while respecting their schedule?" },
    { key: /family|parent|mom|dad|sibling|relative/i, 
      text: "Family situations can be emotionally charged. If you're finding it hard to communicate or feel heard, we can talk about strategies for healthy conversation or coping with difficult dynamics. Would you like to share more about your family situation?" },
    { key: /work|job|office|boss|colleague|manager/i, 
      text: "Work-related stress is very common. If you're feeling anxious about a job situation or interaction, we can discuss ways to manage stress or communicate effectively at work. Would you like to talk more about your work concerns?" },
    { key: /friend|friendship|buddy|pal/i, 
      text: "Friendships can have ups and downs. If you're feeling uncertain about a friend or how to reach out, we can talk about ways to strengthen your connection or handle misunderstandings. Want to share more about your friendship?" },
    { key: /exam|study|school|college|university|test/i, 
      text: "Academic pressures can be tough. If you're worried about exams or studies, we can discuss study strategies, managing stress, or coping with results. Would you like to talk more about your academic situation?" },
    { key: /money|finance|financial|wallet|bills|expenses/i, 
      text: "Money worries can be stressful. If you're dealing with financial uncertainty, we can talk about ways to manage stress or plan next steps. Would you like to discuss your concerns about money?" },
    { key: /health|sick|ill|doctor|hospital|wellness/i, 
      text: "Health concerns can bring up a lot of emotions. If you're worried about your health or someone else's, we can talk about coping strategies or how to seek support. Would you like to share more about your health concerns?" }
  ];
  for (let t of topics) {
    if (t.key.test(input)) return t.text;
  }
  return null;
}

// Advanced paraphrase/empathetic reflection
function reflectUserMessageAdvanced(input, emotion) {
  if (!input || input.length < 8) return null;
  const hedges = [
    "It sounds like",
    "It seems",
    "I'm sensing",
    "From what you're saying,",
    "If I understand right,",
    "Maybe I'm picking up that"
  ];
  const empathy = {
    sadness: ["That must be really tough.", "I'm sorry you're feeling this way.", "It's okay to feel sad about this."],
    anxiety: ["That sounds overwhelming.", "It's understandable to feel anxious.", "Worrying about this is normal."],
    anger: ["That sounds really frustrating.", "It's okay to feel angry.", "Your feelings are valid."],
    positivity: ["That's wonderful to hear!", "I'm glad you're feeling good.", "That's really encouraging!"],
    neutral: ["I'm here to listen.", "Thanks for sharing that.", "Let's talk more about it."]
  };
  const hedge = hedges[Math.floor(Math.random() * hedges.length)];
  const emp = (empathy[emotion] || empathy.neutral)[Math.floor(Math.random() * (empathy[emotion] || empathy.neutral).length)];
  return `${hedge} you're saying: "${input}". ${emp}`;
}

// --- Conversation history management ---
let previousConversations = [];

// --- Persistence for previous conversations ---
const PREV_CONV_KEY = 'mhva_previous_conversations';
// Load from localStorage on startup
try {
  const saved = localStorage.getItem(PREV_CONV_KEY);
  if (saved) previousConversations = JSON.parse(saved);
} catch {}
function savePrevConversations() {
  try {
    localStorage.setItem(PREV_CONV_KEY, JSON.stringify(previousConversations));
  } catch {}
}
function loadPrevConversations() {
  try {
    const saved = localStorage.getItem(PREV_CONV_KEY);
    if (saved) previousConversations = JSON.parse(saved);
  } catch {}
}
loadPrevConversations();
function clearConversationHistory(conversationHistory) {
  if (conversationHistory && conversationHistory.length > 0) {
    previousConversations.push([...conversationHistory]);
    savePrevConversations();
  }
  return "Your conversation history has been cleared. We can start fresh whenever you're ready.";
}
function getPreviousConversations() {
  if (previousConversations.length === 0) return "You don't have any previous conversations saved yet.";
  return previousConversations.map((conv, i) => `Conversation ${i+1}: ${summarizeConversation(conv)}`).join('\n\n');
}

// Expose raw previous conversations for UI
export function getPreviousConversationsRaw() {
  return previousConversations.map((conv, i) => ({
    summary: summarizeConversation(conv),
    full: conv,
    index: i
  }));
}
export function deletePreviousConversation(idx) {
  if (typeof idx === 'number' && idx >= 0 && idx < previousConversations.length) {
    previousConversations.splice(idx, 1);
    savePrevConversations();
  }
}

// --- Conversation summary for advanced realism ---
function summarizeConversation(conversationHistory) {
  if (!conversationHistory || conversationHistory.length === 0) return "We've just started our conversation. Feel free to share anything on your mind!";
  const userMsgs = conversationHistory.filter(msg => msg.type === 'user');
  const emotions = {};
  const topics = {};
  userMsgs.forEach(msg => {
    const em = detectEmotion(msg.text);
    if (!emotions[em]) emotions[em] = 0;
    emotions[em]++;
    // Simple topic extraction from keywords
    const text = msg.text.toLowerCase();
    ['money','exam','family','work','friend','relationship','health','stress','anxiety','sad','angry'].forEach(topic => {
      if (text.includes(topic)) {
        if (!topics[topic]) topics[topic] = 0;
        topics[topic]++;
      }
    });
  });
  // Most frequent emotion
  let mainEmotion = Object.entries(emotions).sort((a,b)=>b[1]-a[1])[0]?.[0] || 'neutral';
  // Top 2 topics
  let mainTopics = Object.entries(topics).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([t])=>t);
  let summary = `Here's a quick summary of our conversation so far: `;
  if (mainEmotion && mainEmotion !== 'neutral') {
    summary += `You've been feeling mostly ${mainEmotion}`;
    if (mainTopics.length) summary += `, especially about ${mainTopics.join(' and ')}`;
    summary += ". ";
  } else if (mainTopics.length) {
    summary += `We've talked a lot about ${mainTopics.join(' and ')}. `;
  } else {
    summary += `We've had a thoughtful conversation. `;
  }
  summary += "If you'd like to talk more about any of these, or try a new support strategy, just let me know!";
  return summary;
}


// Helper: Call Ollama Llama 2 API
async function callOllamaLLM(prompt, history = []) {
  // Compose a chat-style prompt with history
  const context = history.map(msg => `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.text}`).join('\n');
  const fullPrompt = context ? `${context}\nUser: ${prompt}\nAssistant:` : `User: ${prompt}\nAssistant:`;
  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'tinyllama', prompt: fullPrompt, stream: false })
    });
    const data = await response.json();
    if (data && data.response) {
      // Extract only the latest assistant reply after the last 'Assistant:' marker
      const raw = data.response.trim();
      const last = raw.lastIndexOf('Assistant:');
      if (last !== -1) {
        return raw.substring(last + 'Assistant:'.length).trim();
      }
      return raw;
    }
  } catch (e) {
    // Fallback to template logic below
  }
  return null;
}

export const generateResponse = async (input, emotion, conversationHistory = [], recentEmotionTrend = null) => {
  // Try LLM first
  const llmReply = await callOllamaLLM(input, conversationHistory);
  if (llmReply) return llmReply;

  // --- Fallback: old template logic ---
  // Clear conversation history trigger
  if (/\b(clear history|reset conversation|start over|delete chat)\b/i.test(input)) {
    return clearConversationHistory(conversationHistory);
  }
  // Show previous conversations trigger
  if (/\b(show|see|view) (previous|old|past) (conversations|chats|history)\b/i.test(input)) {
    return getPreviousConversations();
  }
  // Conversation summary trigger (user asks for summary)
  if (/\b(summarize|summary|recap|review)\b/i.test(input)) {
    return summarizeConversation(conversationHistory);
  }

  // Check for scenario-specific advice first
  for (const scenario of scenarioAdvice) {
    if (scenario.matcher(input)) {
      return scenario.reply(input);
    }
  }
  // Check for crisis indicators first
  if (detectCrisis(input)) {
    const responseIndex = Math.floor(Math.random() * responseTemplates.crisis.length);
    const resourceIndex = Math.floor(Math.random() * crisisResources.length);
    return `${responseTemplates.crisis[responseIndex]} ${crisisResources[resourceIndex]}`;
  }

  // Summarize recent emotional trend if not provided
  let trend = recentEmotionTrend;
  if (trend === undefined || trend === null) {
    trend = summarizeRecentEmotion(conversationHistory);
  }

  // Get response templates for the detected emotion
  const templates = responseTemplates[emotion] || responseTemplates.neutral;

  // Select a random response template
  const responseIndex = Math.floor(Math.random() * templates.length);
  let response = templates[responseIndex];

  // Add explicit emotion acknowledgment
  if (emotion && emotion !== 'neutral') {
    response = `I recognize you're feeling ${emotion}. ${response}`;
  }

  // Reference emotional trend if it persists (e.g., repeated sadness/anxiety/anger)
  if (trend && trend !== 'neutral' && trend === emotion) {
    response += ` I've noticed you've mentioned feeling ${trend} recently. If you want to talk more about it or try a specific support exercise, let me know.`;
  }

  // Escalate support if negative emotions persist
  const negativeEmotions = ['sadness', 'anxiety', 'anger'];
  if (trend && negativeEmotions.includes(trend)) {
    const userMsgs = conversationHistory.filter(msg => msg.type === 'user').slice(-5);
    const trendCount = userMsgs.filter(msg => detectEmotion(msg.text) === trend).length;
    if (trendCount >= 3) {
      response += ` Since you've mentioned feeling ${trend} several times, it might help to reach out to someone you trust or try one of our support exercises.`;
    }
  }

  // Add variety to responses
  if (conversationHistory.length > 0) {
    // Avoid repetition by checking the last few responses
    const recentResponses = conversationHistory
      .filter(msg => msg.type === 'assistant')
      .slice(-3)
      .map(msg => msg.text);

    // If we've used this template recently, try to get a different one
    if (recentResponses.some(text => text.includes(response))) {
      const newIndex = (responseIndex + 1) % templates.length;
      response = templates[newIndex];
      if (emotion && emotion !== 'neutral') {
        response = `I recognize you're feeling ${emotion}. ${response}`;
      }
    }

    // Add a follow-up question occasionally
    if (Math.random() > 0.5) {
      const questionIndex = Math.floor(Math.random() * followUpQuestions.length);
      response += ` ${followUpQuestions[questionIndex]}`;
    }
  } else {
    // For first-time interactions, add a conversation starter
    const starterIndex = Math.floor(Math.random() * conversationStarters.length);
    response = conversationStarters[starterIndex];
  }

  // Make the response more human-like, conversational, and empathetic
  response = makeHumanLike(response, emotion, conversationHistory);

  // --- Reflective listening and human-like openers/closers ---
  let opener = responseOpeners[Math.floor(Math.random() * responseOpeners.length)];
  let closer = responseClosers[Math.floor(Math.random() * responseClosers.length)];
  let reflection = reflectUserMessageAdvanced(input, emotion);

  // Only add reflection if not already echoed in response
  if (reflection && !response.includes(input)) {
    response = `${reflection} ${response}`;
  }

  // --- Topic-aware elaboration ---
  const topicElab = topicElaboration(input);
  if (topicElab && !response.includes(topicElab)) {
    response = `${response} ${topicElab}`;
  }

  // --- Conversational filler and hedging ---
  const fillers = [
    "Let me think...",
    "That's a really good point...",
    "Hmm...",
    "I appreciate you sharing that...",
    "You know, sometimes it's not easy to talk about these things..."
  ];
  if (Math.random() > 0.6) {
    response = `${fillers[Math.floor(Math.random() * fillers.length)]} ${response}`;
  }

  // Add opener and closer for realism
  response = `${opener} ${response} ${closer}`;

  // --- Deep contextual awareness ---
  // Reference earlier conversation details and emotional trends
  if (conversationHistory && conversationHistory.length > 3) {
    // Find the most repeated emotion in recent history
    const userMsgs = conversationHistory.filter(msg => msg.type === 'user').slice(-8);
    const emotionCounts = {};
    userMsgs.forEach(msg => {
      const em = detectEmotion(msg.text);
      if (!emotionCounts[em]) emotionCounts[em] = 0;
      emotionCounts[em]++;
    });
    // Find the dominant repeated emotion
    let maxEmotion = null, maxCount = 0;
    Object.entries(emotionCounts).forEach(([em, count]) => {
      if (count > maxCount && em !== 'neutral') {
        maxEmotion = em;
        maxCount = count;
      }
    });
    if (maxEmotion && maxCount >= 2 && !response.includes(maxEmotion)) {
      response += ` By the way, earlier you mentioned feeling ${maxEmotion} several times. Since this has come up a few times, maybe we should explore it together or try a new approach.`;
    }
    // Reference a specific topic if it appears multiple times
    const recentTexts = userMsgs.map(msg => msg.text.toLowerCase()).join(' ');
    const keywords = ['money', 'exam', 'family', 'work', 'friend', 'relationship', 'health', 'stress', 'anxiety', 'sad', 'angry'];
    for (let keyword of keywords) {
      const count = (recentTexts.match(new RegExp(keyword, 'g')) || []).length;
      if (count >= 2 && !response.toLowerCase().includes(keyword)) {
        response += ` I also noticed you've brought up "${keyword}" a few times. If you'd like, I can help you reflect on that or suggest a way forward.`;
        break;
      }
    }
    // Offer to summarize conversation if user seems stuck
    if (maxCount >= 3 && Math.random() > 0.7) {
      response += " Would you like a quick summary of what we've talked about so far, or to try a different kind of support?";
    }
  }

  // --- Dynamic conversation flow: context-based follow-up ---
  let followup = null;
  // If the last user message is available, pick a follow-up based on emotion or scenario
  if (conversationHistory && conversationHistory.length > 0) {
    const lastUserMsg = [...conversationHistory].reverse().find(msg => msg.type === 'user');
    if (lastUserMsg) {
      if (emotion === 'sadness') {
        followup = "Is there something specific that triggered these feelings, or would you like to talk more about what's making you sad?";
      } else if (emotion === 'anxiety') {
        followup = "Would you like to try a calming exercise together, or talk more about what's making you anxious?";
      } else if (emotion === 'anger') {
        followup = "Would it help to talk through what made you angry, or would you prefer a grounding exercise?";
      } else if (emotion === 'positivity') {
        followup = "What's something positive you'd like to focus on or celebrate today?";
      } else {
        // For neutral or unknown, pick a random follow-up
        followup = followUpQuestions[Math.floor(Math.random() * followUpQuestions.length)];
      }
    }
  }
  if (followup && !response.includes(followup)) {
    response += ` ${followup}`;
  }

  // --- Personalized support suggestions ---
  const supportSuggestions = {
    sadness: [
      "Would you like to try a gratitude exercise or write down a few things that have helped you in the past?",
      "Sometimes listening to calming music or going for a walk can help. Would you like a suggestion?",
      "Would you like to try positive affirmations together?"
    ],
    anxiety: [
      "Would you like to try a short breathing exercise right now?",
      "Sometimes grounding techniques can help with anxiety. Want to try one together?",
      "Would you like a quick mindfulness or visualization activity?"
    ],
    anger: [
      "Would a grounding exercise or a few deep breaths help right now?",
      "Sometimes writing down your thoughts or moving your body can help with anger. Want to try one?",
      "Would you like to talk about healthy ways to express your feelings?"
    ],
    positivity: [
      "Would you like to practice gratitude or set a positive intention for today?",
      "Would you like to share something good that happened recently?",
      "Would you like to reflect on your achievements or joys today?"
    ],
    neutral: [
      "Would you like to try a grounding exercise or a self-care activity together?",
      "Is there a small thing you could do for yourself right now?",
      "Would you like to check in with your emotions more deeply?"
    ]
  };
  let suggestion = null;
  if (emotion && supportSuggestions[emotion]) {
    suggestion = supportSuggestions[emotion][Math.floor(Math.random() * supportSuggestions[emotion].length)];
  } else {
    suggestion = supportSuggestions.neutral[Math.floor(Math.random() * supportSuggestions.neutral.length)];
  }
  if (suggestion && !response.includes(suggestion)) {
    response += ` ${suggestion}`;
  }

  // --- User agency/meta-conversation check-in ---
  if (Math.random() > 0.8) {
    response += " If this kind of support isn't what you need right now, just let me know—I'm here to adapt to what helps you best.";
  }

  // --- Concise, human-like reply controller ---
  function conciseReply(fullReply) {
    // Split by sentence and keep at most 2-3 key sentences
    const sentences = fullReply.split(/(?<=[.!?])\s+/);
    // Always keep the first sentence (reflection or opener)
    let concise = sentences[0] || '';
    // Try to add a topic elaboration or suggestion if present
    const topicSent = sentences.find(s => /relationship|work|family|meeting|call|money|health|friend|exam|study|school|job|partner|parent|anxiety|sad|angry|stress|support|strategy|concern|communicate|talk|share|coping/i.test(s));
    if (topicSent && !concise.includes(topicSent)) concise += ' ' + topicSent;
    // Add a follow-up or suggestion if present and not too long
    const followupSent = sentences.find(s => /would you like|let me know|can help|want to|try|explore|talk more|share more|is there|how are you|how does that/i.test(s));
    if (followupSent && concise.length < 220 && !concise.includes(followupSent)) concise += ' ' + followupSent;
    // Limit to ~2-3 sentences, max 260 chars
    if (concise.length > 260) {
      concise = concise.slice(0, 257) + '...';
    }
    return concise.trim();
  }

  // --- General-topic fallback (LLM integration) ---
  if (!response || response.trim().length < 4) {
    // Query local LLM (Ollama)
    const llmReply = await queryLLM(input);
    return llmReply;
  }

  return conciseReply(response);
};

/**
 * Polishes a response to sound more like a human (ChatGPT-style)
 * @param {string} text - The response to polish
 * @param {string} emotion - Detected emotion
 * @param {Array} conversationHistory - Conversation history for context
 * @returns {string} - Human-like, conversational response
 */
function makeHumanLike(text, emotion, conversationHistory = []) {
  // Add natural openers, fillers, and empathetic touches
  const openers = [
    "You know, ",
    "Honestly, ",
    "I appreciate you sharing that. ",
    "Thank you for opening up. ",
    "It's completely normal to feel this way. ",
    "Let's talk about it. ",
    "If I were in your shoes, I'd feel similarly. ",
    "It's good that you're expressing your feelings. ",
    "I'm here for you. ",
    "That makes sense. ",
    "I'm listening. "
  ];
  const closer = [
    "If you'd like to share more, I'm here to listen.",
    "Remember, you're not alone in this.",
    "We can get through this together.",
    "Take your time—I'm here for you.",
    "Let me know if you want to try an exercise or talk more.",
    "You're doing your best, and that's enough.",
    "Feel free to keep talking if you'd like."
  ];

  // Randomly add an opener and/or closer for variety
  let result = text.trim();
  if (Math.random() > 0.5) {
    result = openers[Math.floor(Math.random() * openers.length)] + result;
  }
  if (Math.random() > 0.5) {
    result = result + " " + closer[Math.floor(Math.random() * closer.length)];
  }

  // Add a little more empathy for negative emotions
  if (["sadness", "anxiety", "anger"].includes(emotion)) {
    if (Math.random() > 0.5) {
      result += " And please remember, your feelings are valid.";
    }
  }

  // Make sure the response still sounds natural
  return result.replace(/\s+/g, ' ').replace('..', '.');
}

/**
 * Adds variation to speech patterns for more natural-sounding responses
 * @param {string} text - Text to add variation to
 * @returns {string} - Text with SSML markup for speech variation
 */
export const addSpeechVariation = (text) => {
  // Add slight pauses at punctuation
  let ssmlText = text
    .replace(/\./g, '.<break time="500ms"/>')
    .replace(/\?/g, '?<break time="500ms"/>')
    .replace(/\!/g, '!<break time="500ms"/>');
  
  // Add emphasis to important words (simplified approach)
  const emphasisWords = ['important', 'remember', 'breathe', 'focus', 'calm', 'relax', 'safe'];
  emphasisWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    ssmlText = ssmlText.replace(regex, `<emphasis>${word}</emphasis>`);
  });
  
  return `<speak>${ssmlText}</speak>`;
};
