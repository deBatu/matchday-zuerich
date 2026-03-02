# MatchDay Zürich - MVP Architecture

## Overview

MatchDay Zürich is a mobile MVP for hobby football teams in Zürich to discover other teams, post match requests, confirm matches, and chat.

- Frontend: Expo React Native + TypeScript
- Backend: Firebase Auth, Firestore, Storage, Cloud Functions
- Scope constraints: Zürich only, 25km radius, no payments/ads

## App Layers (Clean Structure)

- `components`: reusable visual building blocks
- `screens`: feature entry points
- `services`: Firebase and domain data access
- `types`: Firestore entities and navigation types
- `hooks`: focused state/data hooks
- `config`: admin/runtime constants

## Firestore Collections

- `users`: auth profile + team linkage
- `teams`: team profile, location, preferences, ranking/rating fields
- `matchRequests`: open requests posted by teams
- `matches`: confirmed matches with chat room id
- `messages`: realtime chat messages by chat room

## Acceptance Flow

1. Team A creates `matchRequests` document.
2. Team B accepts through callable function (`acceptMatchRequest`).
3. Cloud Function marks request accepted and creates `matches` document atomically.
4. Chat becomes available using `chatRoomId`.

## Bonus Implemented

- Ranking score field (`rankingScore`)
- Team ratings fields (`averageRating`, `teamARating`, `teamBRating`)
- Admin runtime config (`app/src/config/adminConfig.ts`)
