# D2D CRM - Door-to-Door Customer Relationship Management

## Overview
This is a modern web application for managing door-to-door sales leads. It was converted from a native iOS app to a web application using React, with plans to package it for iOS using Capacitor.

## Tech Stack
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Database**: Firebase Firestore
- **Maps**: React Leaflet + OpenStreetMap
- **Routing**: React Router
- **Future**: Capacitor (for iOS packaging)

## Core Features
1. **Map View** - Visualize all leads on an interactive map with OpenStreetMap
2. **Pipeline View** - Kanban-style board showing leads by sales stage
3. **Add Lead** - Form with interactive map for selecting lead locations
4. **Real-time Sync** - Firebase Firestore provides real-time data updates

## Current State (November 10, 2025)
- ✅ React + Vite project configured for Replit (port 5000, allow all hosts)
- ✅ Tailwind CSS v4 installed and configured
- ✅ Firebase SDK integrated
- ✅ Lead data models and service layer created
- ✅ Map View component with lead pins
- ✅ Pipeline View with drag-and-drop stages
- ✅ Add Lead form with location picker
- ✅ Responsive navigation
- ⚠️ Firebase credentials need to be configured

## Firebase Setup
To connect to Firebase:

1. **Create a Firebase project** at https://console.firebase.google.com
2. **Enable Firestore Database** in your Firebase project
3. **Get your configuration** from Project Settings > General > Your apps
4. **Create a `.env` file** in the project root with:
   ```
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```
5. **Restart the dev server** to apply the new environment variables

## Project Structure
```
├── src/
│   ├── components/       # Reusable UI components (future)
│   ├── context/          # React context providers
│   │   └── LeadContext.tsx    # Lead state management
│   ├── lib/              # Utilities and services
│   │   ├── firebase.ts        # Firebase configuration
│   │   └── leadService.ts     # Lead CRUD operations
│   ├── pages/            # Main application pages
│   │   ├── MapView.tsx        # Interactive map view
│   │   ├── PipelineView.tsx   # Sales pipeline kanban
│   │   └── AddLead.tsx        # Lead creation form
│   ├── types/            # TypeScript type definitions
│   │   └── lead.ts            # Lead data models
│   ├── App.tsx           # Main app component with routing
│   ├── main.tsx          # App entry point
│   └── index.css         # Global styles (Tailwind)
├── .env.example          # Template for environment variables
└── vite.config.ts        # Vite configuration (Replit-ready)
```

## Data Model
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

## Future: iOS Packaging with Capacitor
Once the web app is tested and working:

1. Install Capacitor: `npm install @capacitor/core @capacitor/cli @capacitor/ios`
2. Initialize: `npx cap init`
3. Add iOS platform: `npx cap add ios`
4. Build web app: `npm run build`
5. Sync to iOS: `npx cap sync`
6. Open in Xcode: `npx cap open ios`

This will generate an Xcode project that can be imported back into Xcode for App Store submission.

## Development
- **Start dev server**: Already running on port 5000
- **View app**: Use the Replit preview window
- **Hot reload**: Changes auto-reload in the browser

## Next Steps
1. Configure Firebase credentials (see Firebase Setup above)
2. Test lead creation and management
3. Add authentication (optional)
4. Customize styling and branding
5. Package with Capacitor for iOS when ready
