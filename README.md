# QuizKwik - Daily Quiz & Trivia Platform

A modern React-based quiz application that offers daily trivia challenges, rewards, and competitive gameplay.

## Features

- **Daily Trivia**: New questions every day to test your knowledge
- **Multiple Game Modes**: Daily Trivia, Daily Play & Win, and Play Like King
- **Leaderboard**: Compete with other players and climb the rankings
- **Rewards System**: Earn bonuses and rewards for your performance
- **Mobile App**: Available on Google Play Store and Apple App Store
- **Responsive Design**: Works perfectly on desktop and mobile devices

## Tech Stack

- **React 19**: Latest version with modern features
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Icons**: Beautiful icons for the UI
- **ESLint**: Code quality and consistency

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd QuizNow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
src/
├── components/          # React components
│   ├── AppPromo.jsx    # Mobile app promotion
│   ├── EarnBonus.jsx   # Bonus earning section
│   ├── Footer.jsx      # Site footer
│   ├── GameModes.jsx   # Available game modes
│   ├── HeroSection.jsx # Main hero section
│   ├── HowItWorks.jsx  # How to play guide
│   ├── Stats.jsx       # Statistics section
│   ├── TopUsers.jsx    # Leaderboard
│   └── Winners.jsx     # Winners showcase
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## Components Overview

- **HeroSection**: Main landing section with call-to-action
- **Stats**: Displays platform statistics and achievements
- **HowItWorks**: Step-by-step guide on how to play
- **GameModes**: Different quiz modes available
- **EarnBonus**: Information about earning rewards
- **TopUsers**: Leaderboard showing top players
- **Winners**: Showcase of recent winners
- **AppPromo**: Mobile app download promotion
- **Footer**: Site navigation and links

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact the development team.
