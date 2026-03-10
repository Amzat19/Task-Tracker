# Task Tracker

A simple, clean task management app built with React Native, Expo, and TypeScript.

## Features

- ✅ Create, complete, and delete tasks
- 🔄 Filter tasks by All, Active, or Completed
- 💾 Persistent local storage using AsyncStorage
- 🎨 Clean, modern UI with empty states
- ⌨️ Keyboard-friendly input handling

## Tech Stack

- **React Native** (0.73.0) - Cross-platform mobile framework
- **Expo** (50.0.0) - Development platform and tooling
- **TypeScript** - Type safety and better developer experience
- **AsyncStorage** - Local data persistence
- **React Hooks** - State management with custom `useTasks` hook

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npx expo start

# 3. Scan the QR code with Expo Go (iOS/Android) or press 'i'/'a' for simulator
```

## Project Structure

src/
├── components/ # Reusable UI components
├── screens/ # Screen components
├── hooks/ # Custom React hooks
├── types/ # TypeScript interfaces
└── utils/ # Storage utilities

## Libraries Used

@react-native-async-storage/async-storage: Chosen for simple, reliable local persistence. Alternative was Redux Persist, but that would be overkill for this single-user app.
uuid: For generating unique task IDs (using timestamp as fallback)

## What I'd Improve With More Time

- Animations: Add React Native Reanimated for smooth list item animations
- Swipe Actions: Implement swipe-to-complete/delete gestures
- Categories/Tags: Allow users to organize tasks with color-coded categories
- Date Scheduling: Add due dates and reminder notifications
- Search: Add a search bar to filter tasks by text
- Undo: Show a toast/undo option when deleting tasks
- Tests: Add Jest/React Native Testing Library tests
- Theming: Support dark mode

## Architecture Decisions

- Single Screen: Kept it simple with one screen; would add React Navigation for multi-screen flows
- Optimistic UI: Updates render immediately, storage persists asynchronously
- Validation: Prevents empty tasks at both UI and logic layers
- Separation of Concerns: UI components are presentational; logic lives in the custom hook

## Run the App

```bash
# Start the development server
npx expo start
```

You'll see a QR code in the terminal. You have 3 options to run the app:

1. On your physical phone (Easiest):

- Install Expo Go app from App Store (iOS) or Play Store (Android)
- Scan the QR code with your phone camera

2. iOS Simulator (Mac only):

- Press i in the terminal
- Requires Xcode installed

3. Android Emulator:

- Press a in the terminal
- Requires Android Studio installed

## Troubleshooting

If you get "command not found: expo":

```bash
npx expo start
```

## If you get TypeScript errors:

```bash
npx tsc --noEmit
```

## If the app won't load:

- Clear cache: npx expo start -c
- Make sure your phone and computer are on the same WiFi network

## If AsyncStorage doesn't persist:

This happens on some simulators; try on a physical device with Expo Go

## Final Steps for Submission

Once everything works:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Task Tracker app"

# Create GitHub repository and push (you'll need to create the repo on GitHub first)
git remote add origin https://github.com/YOUR_USERNAME/task-tracker.git
git branch -M main
git push -u origin main
```
