import * as admin from "firebase-admin";
import { onCall, HttpsError } from "firebase-functions/https";

admin.initializeApp();
const db = admin.firestore();

type MatchType = "5v5" | "6v6" | "8v8" | "11v11";
type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

interface AcceptMatchInput {
  requestId: string;
  teamBId: string;
}

export const acceptMatchRequest = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Authentication is required.");
  }

  const data = request.data as AcceptMatchInput;
  if (!data.requestId || !data.teamBId) {
    throw new HttpsError("invalid-argument", "requestId and teamBId are required.");
  }

  const requestRef = db.collection("matchRequests").doc(data.requestId);
  const requestSnap = await requestRef.get();
  if (!requestSnap.exists) {
    throw new HttpsError("not-found", "Match request not found.");
  }

  const requestData = requestSnap.data();
  if (!requestData || requestData.status !== "open") {
    throw new HttpsError("failed-precondition", "Match request already accepted or closed.");
  }

  const matchRef = db.collection("matches").doc();
  const chatRoomId = `match_${matchRef.id}`;

  await db.runTransaction(async (transaction) => {
    transaction.update(requestRef, { status: "accepted" });
    transaction.set(matchRef, {
      requestId: data.requestId,
      teamAId: requestData.teamId,
      teamBId: data.teamBId,
      matchType: requestData.matchType as MatchType,
      skillLevel: requestData.skillLevel as SkillLevel,
      date: requestData.preferredDate,
      time: requestData.preferredTime,
      locationName: requestData.suggestedLocation,
      latitude: requestData.latitude,
      longitude: requestData.longitude,
      status: "confirmed",
      chatRoomId,
      createdAt: new Date().toISOString()
    });
  });

  return { matchId: matchRef.id, chatRoomId };
});
