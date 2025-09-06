# League Timer - Minimap Reminder

A simple timer application designed for League of Legends players to remind them to check their minimap every 5 seconds.

## Features

- ⏱️ **Timer Display**: Shows elapsed time in MM:SS format
- 🔊 **Audio Reminders**: Plays different sounds every 5 seconds
- 🗺️ **Visual Alerts**: Flashing text reminder to check minimap
- 🎮 **Gaming-themed UI**: Dark theme with League-inspired colors
- 📱 **Responsive Design**: Works on desktop and mobile devices

## How to Use

1. Click the **Start** button to begin the timer
2. Every 5 seconds, you'll hear a sound and see a visual reminder
3. Use **Stop** to pause the timer
4. Use **Reset** to clear the timer and start over

## Development

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Tech Stack

- **Vite** - Build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Web Audio API** - For generating reminder sounds

## Audio Features

The application generates different musical tones (A4, C5, E5, G5, A5) to provide variety in the audio reminders. Each sound is a short beep that decays naturally.

## Browser Compatibility

- Modern browsers with Web Audio API support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for League Players

- Keep the timer running during your games
- The 5-second interval helps build muscle memory for map awareness
- Use headphones or speakers at a comfortable volume
- The visual reminder appears for 2 seconds after each audio cue

---

Built with ❤️ for the League of Legends community
