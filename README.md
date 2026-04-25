# Task App - React Native Assignment

This is a simple mobile application built with React Native (Expo) to manage a list of tasks. 

## Functional Requirements Fulfilled
- **Task List Screen**: Displays tasks with their title and status. Allows users to add, mark as Done/Not Done, delete, and view task details.
- **Task Detail Screen**: Displays the task title, status, and description. Provides a button to return to the task list.
- **State Management**: Uses React Context to store tasks in memory.
- **Navigation**: Uses React Navigation for seamless transitions between screens.
- **UI/UX**: Simple, clean, and functional design.

## Project Structure

```
task-app/
├── App.tsx                     # Main application entry point that wraps providers
├── src/
│   ├── context/
│   │   └── TaskContext.tsx     # React Context for global state management (tasks)
│   ├── navigation/
│   │   └── AppNavigator.tsx    # Stack Navigation configuration
│   ├── screens/
│   │   ├── TaskListScreen.tsx  # Screen 1 - Displays the list of tasks and handles task creation
│   │   └── TaskDetailScreen.tsx# Screen 2 - Displays detailed information about a selected task
│   └── types/
│       └── index.ts            # TypeScript definitions for the application
```

## How to Run the Project

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository to your local machine.
2. Navigate to the project directory:
   ```bash
   cd task-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the Expo development server:
```bash
npx expo start
```

- **iOS**: Press `i` in the terminal to open the iOS simulator (requires Xcode on macOS).
- **Android**: Press `a` in the terminal to open the Android emulator (requires Android Studio).
- **Physical Device**: Download the Expo Go app on your phone and scan the QR code displayed in the terminal.

## Technologies Used
- React Native
- Expo
- React Navigation
- TypeScript
