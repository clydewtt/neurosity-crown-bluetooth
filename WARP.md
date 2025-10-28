# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Commands
- **Start dev server**: `npm run dev` - Launches Vite dev server (typically on http://localhost:5173)
- **Build for production**: `npm run build` - Creates optimized production build in `dist/`
- **Preview production**: `npm run preview` - Serves the production build locally
- **Lint code**: `npm run lint` - Runs ESLint on all files

### Testing
This project does not currently have a test suite configured.

## Architecture Overview

### Application Structure
This is a React + Vite single-page application that interfaces with the Neurosity Crown brain-computer interface device.

**Key architectural patterns:**
- **Custom hooks pattern**: Core Neurosity SDK integration is abstracted into `useNeurosity` hook
- **State management**: Uses React's built-in `useState` for all state management (no external state library)
- **Real-time data subscriptions**: Uses RxJS-based observables from `@neurosity/sdk` for streaming brain metrics
- **Component composition**: App splits into two main UI components (Connection, BrainData) that communicate via props

### Data Flow
1. `App.jsx` is the main orchestrator that uses `useNeurosity` hook
2. `useNeurosity` manages a single Neurosity SDK instance with lifecycle:
   - Initializes with `autoSelectDevice: true` on mount
   - Handles authentication state (disconnected → connecting → connected/error)
   - Provides login/logout methods to child components
3. `Connection` component handles auth UI and credential collection
4. `BrainData` component subscribes to real-time brain metrics only when connected:
   - Calm probability (relaxation)
   - Focus probability (concentration)
   - Kinesis probability (motor imagery, specifically left arm)
   - Signal quality (electrode connection quality)

### Critical Dependencies
- **@neurosity/sdk**: Official SDK that handles device communication, authentication, and data streaming
  - Uses RxJS observables for real-time data
  - Authentication persists across sessions
  - Auto-selects available Crown device when enabled
- **Browser requirement**: Requires Web Bluetooth API support (Chrome, Edge, Opera recommended)

### State Management Details
- **Connection states**: `'disconnected'` → `'connecting'` → `'connected'` or `'error'`
- **Subscription lifecycle**: All brain metric subscriptions are created/destroyed in `useEffect` to prevent memory leaks
- **Error handling**: Errors from SDK operations are caught and stored in state for UI display

## Code Conventions

### Component Structure
- Components use named exports (e.g., `export const BrainData`)
- Main App uses default export
- Each component has a corresponding CSS file in the same directory

### React Patterns
- Functional components only (no class components)
- Hooks are used for all state and side effects
- Effect cleanup functions properly unsubscribe from Neurosity observables

### ESLint Configuration
- Uses flat config format (`eslint.config.js`)
- Ignores `dist/` directory
- Enforces React Hooks rules
- Allows unused variables with capital letters or underscores (e.g., constants)

## Working with Neurosity SDK

### Authentication
- Login requires email/password credentials to Neurosity account
- SDK handles session persistence internally
- Always check `neurosity` instance exists before calling methods

### Subscribing to Brain Metrics
Pattern used throughout `BrainData.jsx`:
```javascript
const subscription = neurosity.metricName().subscribe((data) => {
  // Handle data
});
// Always unsubscribe in cleanup
return () => subscription.unsubscribe();
```

Available metrics:
- `calm()` - Returns `{ probability: number }` (0-1)
- `focus()` - Returns `{ probability: number }` (0-1)
- `kinesis(action)` - Takes action string (e.g., 'leftArm'), returns `{ probability: number }`
- `signalQuality()` - Returns array of channel objects with `standardDeviation` values

### Device Connection
- SDK automatically connects to Crown device after successful authentication when `autoSelectDevice: true`
- Connection persists until explicit logout or device power-off

## Styling
- Uses pure CSS (no preprocessors or CSS-in-JS)
- Dark theme with gradient backgrounds
- Responsive design (works on desktop and mobile)
- CSS Grid and Flexbox for layouts
