# MatchDay Zürich

Tinder-style football team matching app for hobby teams in Zürich.

## Stack

- Mobile: Expo React Native + TypeScript
- Backend: Firebase Auth, Firestore, Storage, Cloud Functions
- Maps: Google Maps (`react-native-maps`)

## Monorepo Structure

```txt
matchday-zuerich/
  app/          # Expo React Native mobile app
  functions/    # Firebase Cloud Functions
  docs/         # Architecture and setup docs
```

## MVP Features (V1)

- Onboarding with email + Google login
- Team creation with skill level, match types, preferred play time, logo picker
- Swipe-style nearby team discovery (Zürich only)
- Match request posting (type/date/time/location)
- Match acceptance via Cloud Function
- Realtime chat after confirmation
- My Matches (upcoming/past)
- Bonus:
  - Ranking score field
  - Team ratings fields
  - Admin config constants

## Hardcoded Scope

- City fixed to Zürich
- Radius fixed to 25km
- No payments, no monetization, no ads

## Local Setup

### 1) Clone and install

```bash
git clone <your-repo-url>
cd matchday-zuerich
cd app && npm install
cd ../functions && npm install
```

### 2) Configure Firebase and Google Auth

Follow `docs/firebase-setup.md`.

Create `app/.env`:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_GOOGLE_EXPO_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=
```

### 3) Run mobile app

```bash
cd app
npm run start
```

### 4) Deploy backend

```bash
cd functions
npm run build
firebase deploy --only functions
firebase deploy --only firestore:rules,storage
```

## Firestore Collections

- `users`
- `teams`
- `matchRequests`
- `matches`
- `messages`

All interfaces are strongly typed in `app/src/types/firestore.ts`.

## Production Notes

- Add proper Google OAuth config for iOS/Android production builds.
- Add Firestore indexes when prompted by Firebase console.
- Replace placeholder location selection with map place autocomplete.
