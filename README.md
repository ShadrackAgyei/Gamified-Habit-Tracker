# Habits - Gamified Habit Tracker

A minimalistic, gamified habit tracker mobile web app with Apple-inspired design language. Track your daily habits, earn XP, level up, and maintain streaks.

## Features

- **Daily Check-in System** - Mark habits as completed with smooth animations
- **XP & Leveling** - Earn 10 XP per habit, with bonus XP for streaks
- **Streak Tracking** - Visual indicators for your current streak with fire emoji
- **Level Up Celebrations** - Animated modals when you reach a new level
- **Weekly Statistics** - Visual charts showing your weekly completion rate
- **Apple Design Language** - SF Pro font, frosted glass effects, rounded corners, subtle shadows
- **Mobile-First** - Optimized for 320px-428px mobile viewports
- **PWA Support** - Install as a mobile app with manifest and app icons
- **LocalStorage** - All data persists in your browser

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **LocalStorage API** - Data persistence

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Gamified-Habit-Tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── HabitCard.jsx   # Individual habit card with checkbox
│   ├── HabitForm.jsx   # Modal form for creating habits
│   ├── LevelCard.jsx   # User level and XP progress
│   ├── LevelUpModal.jsx # Level up celebration
│   ├── ProgressBar.jsx # Animated progress bar
│   ├── StatsCard.jsx   # Statistics overview
│   ├── WeeklySummary.jsx # Weekly chart
│   └── XPNotification.jsx # XP gain notification
├── hooks/              # Custom React hooks
│   └── useHabits.js   # Main state management hook
├── utils/              # Utility functions
│   ├── constants.js   # App constants and calculations
│   └── storage.js     # LocalStorage operations
├── App.jsx            # Main app component
├── main.jsx          # React entry point
└── index.css         # Global styles and Tailwind

public/
├── manifest.json     # PWA manifest
└── icon.svg         # App icon
```

## Game Mechanics

### XP System
- **Base XP**: 10 XP per completed habit
- **Streak Bonus**: Additional XP based on streak length
  - 3-day streak: +5 XP
  - 7-day streak: +10 XP
  - 30-day streak: +25 XP
  - And more...

### Leveling
- **100 XP per level**
- Progress bar shows XP toward next level
- Celebratory animation on level up

### Streaks
- Tracked individually per habit
- Visual fire emoji indicator
- Contributes to bonus XP calculation
- Breaks if habit not completed for a day

## Design Philosophy

This app follows Apple's design principles:

- **Minimalism** - Every element serves a clear purpose
- **Whitespace** - Generous spacing for clarity
- **Typography** - SF Pro font family
- **Colors** - Apple Blue (#007AFF) as primary accent
- **Shadows** - Subtle, layered shadows
- **Glass Effects** - Frosted glass backgrounds
- **Animations** - Smooth, purposeful transitions

## Browser Support

- Modern browsers with LocalStorage support
- iOS Safari (recommended for best experience)
- Chrome Mobile
- Firefox Mobile

## License

See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
