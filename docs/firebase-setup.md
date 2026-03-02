# Firebase Setup Guide

1. Create a Firebase project in Google Firebase Console.
2. Enable Authentication providers:
   - Email/Password
   - Google
3. Create Firestore database in production mode.
4. Enable Storage.
5. Install Firebase CLI and login:
   - `npm i -g firebase-tools`
   - `firebase login`
6. In repo root, set your project:
   - Update `.firebaserc` with your project id.
7. Deploy security rules:
   - `firebase deploy --only firestore:rules,storage`
8. Configure Expo environment variables in `app/.env`:
   - `EXPO_PUBLIC_FIREBASE_API_KEY`
   - `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
   - `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `EXPO_PUBLIC_FIREBASE_APP_ID`
   - `EXPO_PUBLIC_GOOGLE_EXPO_CLIENT_ID`
   - `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID`
   - `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`
9. Deploy Cloud Functions:
   - `cd functions`
   - `npm install`
   - `npm run build`
   - `firebase deploy --only functions`
