# Mental Health Assistant

A modern, professional Progressive Web Application (PWA) that provides mental health support through voice interaction. This application uses the Web Speech API for both speech recognition and synthesis, allowing it to work entirely offline after the initial load.

##  Features

- ** Modern Professional UI**: Clean, modern design with professional styling and smooth animations
- ** 100% Offline Functionality**: Works offline after initial load using service workers
- ** Voice Interaction**: Uses Web Speech API for speech recognition and synthesis
- ** Emotional Support**: Provides empathetic responses based on user's speech and detected sentiment
- ** Coping Tools**:
  - Breathing exercise with animated visuals and voice guidance
  - Grounding exercise (5-4-3-2-1) with numbered steps and audio
  - Positive affirmations based on user mood
- ** Emotion Detection**: Detects emotions in speech/text using keyword/phrase matching
- ** Contextual Memory**: Stores conversation history in browser's localStorage
- ** Voice Customization**: Allows users to select voice, pitch, and speed
- ** Hold-to-Talk**: Implements a hold-to-talk microphone button
- ** Dark Mode**: Provides a dark-mode, responsive UI
- ** PWA Support**: Can be installed and run like a native app
- ** Accessibility**: Professional focus states and ARIA compliance

##  Project Structure

```
mental-health-voice-assistant/
├── client/                   # React frontend (modern UI)
│   ├── public/               # Public assets
│   │   ├── index.html        # HTML entry point
│   │   ├── manifest.json     # PWA manifest
│   │   └── service-worker.js # Service worker for offline functionality
│   ├── src/                  # Source code
│   │   ├── components/       # React components
│   │   ├── contexts/         # React contexts (Voice, Theme)
│   │   ├── utils/            # Utility functions (emotion detection, responses)
│   │   ├── App.js            # Main App component
│   │   ├── App.css           # Modern styling with design system
│   │   └── index.js          # JavaScript entry point
│   └── package.json          # Client dependencies
└── server/                   # Express backend (for serving the PWA)
    ├── package.json          # Server dependencies
    └── server.js             # Express server
```

### Development

**Start the React development server:**
```bash
cd client
npm start
```

**Start the Express server (for PWA hosting):**
```bash
cd ../server
npm start
```

The application will be available at `http://localhost:3000`

##  Usage

1. **Voice Assistant**: Click and hold the microphone button to start talking
2. **Breathing Exercise**: Navigate to the Breathing tab for guided meditation
3. **Grounding Exercise**: Use the 5-4-3-2-1 technique for anxiety relief
4. **Affirmations**: Receive positive affirmations based on your mood
5. **Settings**: Customize voice settings and toggle dark mode

