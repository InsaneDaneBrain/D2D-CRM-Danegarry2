# D2D CRM - Door-to-Door Customer Relationship Management

## Overview
A modern, full-featured web application for managing door-to-door sales leads with Firebase backend, interactive maps, sales pipeline visualization, user authentication, and analytics dashboard. Originally converted from a native iOS app to a web application using React, with plans to package it for iOS using Capacitor.

## Tech Stack
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication (Email/Password)
- **Maps**: React Leaflet + OpenStreetMap
- **Routing**: React Router v6
- **UI Libraries**: Lucide React (icons), Framer Motion (animations), Recharts (charts), Sonner (toast notifications)
- **Future**: Capacitor (for iOS packaging)

## Core Features

### 1. User Authentication & Management
- **Email/Password Authentication** via Firebase Auth
- **User Profiles** stored in Firestore with role-based access
- **Protected Routes** requiring authentication
- **Organization Assignment** for multi-tenant support
- **Demo Mode** - Full functionality without Firebase for testing
- **Modern Login/Signup Pages** with gradient designs and validation

### 2. Dashboard & Analytics
- **KPI Cards** showing Total Leads, Conversion Rate, Closed Won deals, and Revenue
- **Pipeline Distribution Chart** visualizing leads across sales stages
- **Weekly Activity Chart** tracking lead engagement over time
- **Real-time Data** updates from Firebase or mock data

### 3. Lead Management
- **Map View** - Interactive map with lead location pins and clustering
- **Pipeline View** - Kanban-style board with emoji stage indicators and smooth animations
- **Add Lead Form** - Modern form with interactive map for location selection
- **Lead CRUD Operations** - Create, read, update, delete with toast notifications

### 4. Modern UI/UX
- **Sidebar Navigation** with blue gradient and user profile section
- **Responsive Design** optimized for desktop and mobile
- **Framer Motion Animations** for smooth page transitions and interactions
- **Toast Notifications** for user feedback on all actions
- **Loading States** throughout the application

## Current State (November 10, 2025)
✅ **Completed Features:**
- React + Vite project configured for Replit (port 5000, allow all hosts)
- Tailwind CSS v4 with modern styling system
- Firebase SDK integrated (Firestore + Authentication)
- Complete authentication system with login/signup
- User profile management in Firestore
- Protected routes with AuthContext
- Professional Dashboard with KPI cards and charts
- Lead data models and service layer
- Mock data service for demo mode
- Map View with OpenStreetMap integration
- Pipeline View with animated stage transitions
- Add Lead form with location picker
- Modern sidebar navigation layout
- Toast notification system
- Comprehensive TypeScript types

⚠️ **Configuration Needed:**
- Firebase credentials need to be added to `.env` file
- Firestore security rules needed for production

🚧 **In Progress / Future:**
- User profile editing page
- Lead assignment to specific users
- Drag-and-drop pipeline functionality (dnd-kit installed)
- Lead detail page with activity timeline
- Advanced filtering and search

## Firebase Setup

### Authentication & Firestore Setup
1. **Create a Firebase project** at https://console.firebase.google.com
2. **Enable Firestore Database** in your Firebase project
3. **Enable Authentication** with Email/Password provider
4. **Get your configuration** from Project Settings > General > Your apps
5. **Create a `.env` file** in the project root:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```
6. **Restart the dev server** to apply environment variables

### Firestore Security Rules (Production)
Before deploying to production, add these security rules in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    match /leads/{leadId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (resource.data.organizationId == get(/databases/$(database)/documents/users/$(request.auth.uid)).data.organizationId);
    }
  }
}
```

## Project Structure
```
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Layout.tsx            # Main layout with sidebar
│   │   └── ProtectedRoute.tsx    # Route protection wrapper
│   ├── context/              # React context providers
│   │   ├── AuthContext.tsx       # Authentication & user state
│   │   └── LeadContext.tsx       # Lead data management
│   ├── lib/                  # Utilities and services
│   │   ├── firebase.ts           # Firebase configuration
│   │   ├── leadService.ts        # Firebase lead operations
│   │   ├── mockLeadService.ts    # Demo mode lead operations
│   │   └── mockData.ts           # Sample data for demo mode
│   ├── pages/                # Main application pages
│   │   ├── Login.tsx             # Login page
│   │   ├── Signup.tsx            # User registration
│   │   ├── Dashboard.tsx         # Analytics dashboard
│   │   ├── MapView.tsx           # Interactive map view
│   │   ├── PipelineView.tsx      # Sales pipeline kanban
│   │   └── AddLead.tsx           # Lead creation form
│   ├── types/                # TypeScript type definitions
│   │   ├── lead.ts               # Lead data models
│   │   └── user.ts               # User & auth models
│   ├── App.tsx               # Main app with routing
│   ├── main.tsx              # App entry point
│   └── index.css             # Global Tailwind styles
├── .env                      # Environment variables (create this)
├── .env.example              # Environment template
├── package.json              # Dependencies
├── vite.config.ts            # Vite configuration (Replit-ready)
└── tsconfig.json             # TypeScript configuration
```

## Data Models

### User Model
```typescript
type UserRole = 'admin' | 'manager' | 'sales';

interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  organizationId?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Lead Model
```typescript
type LeadStatus = 'new' | 'contacted' | 'interested' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';

interface Lead {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  status: LeadStatus;
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Demo Mode
The application intelligently operates in two modes:

### With Firebase Configured
- Full authentication with real user accounts
- Data persisted to Firestore
- Multi-user support with organizations
- Real-time data synchronization

### Without Firebase (Demo Mode)
- Mock authentication with default user
- Sample data for testing UI and features
- All CRUD operations work with in-memory storage
- Perfect for development and demos

## iOS Packaging with Capacitor
Once the web app is ready for mobile:

1. **Install Capacitor**:
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/ios
   ```

2. **Initialize**:
   ```bash
   npx cap init
   ```

3. **Add iOS platform**:
   ```bash
   npx cap add ios
   ```

4. **Build web app**:
   ```bash
   npm run build
   ```

5. **Sync to iOS**:
   ```bash
   npx cap sync
   ```

6. **Open in Xcode**:
   ```bash
   npx cap open ios
   ```

This generates an Xcode project ready for App Store submission.

## Development

### Running the App
- **Dev server**: Automatically running on port 5000
- **Preview**: Use the Replit preview window
- **Hot reload**: Changes auto-reload in browser
- **Demo mode**: Works out of the box without Firebase

### Key Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Next Steps
1. **Configure Firebase** (optional - works in demo mode without it)
   - Create Firebase project and enable Authentication + Firestore
   - Add credentials to `.env` file
   - Set up Firestore security rules for production

2. **Customize & Extend**
   - Add user profile editing page
   - Implement lead assignment to users
   - Enable drag-and-drop in pipeline
   - Build lead detail page with timeline
   - Add advanced search and filtering

3. **Deploy to Production**
   - Configure Firebase security rules
   - Set up custom domain
   - Enable Firebase hosting or use Replit deployment

4. **Package for iOS**
   - Follow Capacitor setup steps above
   - Test on iOS simulator
   - Submit to App Store when ready

## Architecture Highlights

### Context-Based State Management
- **AuthContext**: Manages user authentication state and Firebase Auth integration
- **LeadContext**: Handles lead data with automatic Firebase/mock mode switching

### Service Layer Pattern
- **leadService.ts**: Firebase Firestore operations
- **mockLeadService.ts**: In-memory operations for demo mode
- Clean abstraction allows seamless switching between modes

### Type Safety
- Comprehensive TypeScript types for all data models
- Strict type checking prevents runtime errors
- IntelliSense support for better DX

### Modern React Patterns
- Functional components with hooks
- Context API for global state
- Protected routes with authentication
- Lazy loading and code splitting ready
