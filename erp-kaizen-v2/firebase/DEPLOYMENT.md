# Firebase Hosting Configuration

## Setup Firebase CLI

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase project
firebase init hosting
```

## Deploy Commands

```bash
# Build the project
npm run build

# Deploy to Firebase Hosting
npm run firebase:deploy

# Deploy only Firestore rules
npm run firebase:rules

# Deploy only Firestore indexes
npm run firebase:indexes
```

## Environment Setup

1. Create `.env.local` file with Firebase config
2. Update `firebase/config.ts` with your project details
3. Deploy Firestore rules and indexes
4. Configure Firebase Hosting

## Project Configuration

- **Project ID**: artboundless-2b45c
- **Hosting URL**: https://artboundless-2b45c.web.app
- **Firestore**: artboundless-2b45c.firebaseapp.com
- **Storage**: artboundless-2b45c.firebasestorage.app

## Security Rules

Current rules allow all authenticated users to read/write all collections.
This is for development purposes only.

For production, implement proper role-based security rules.
