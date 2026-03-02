import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "./firebase";
import { Match, MatchRequest } from "@/types/firestore";

export async function createMatchRequest(
  request: Omit<MatchRequest, "id" | "status" | "createdAt">
): Promise<string> {
  const ref = await addDoc(collection(db, "matchRequests"), {
    ...request,
    status: "open",
    createdAt: new Date().toISOString()
  });
  return ref.id;
}

export async function listOpenMatchRequests(): Promise<MatchRequest[]> {
  const requestQuery = query(collection(db, "matchRequests"), where("status", "==", "open"));
  const snapshot = await getDocs(requestQuery);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }) as MatchRequest);
}

export async function acceptMatchRequest(
  request: MatchRequest,
  teamBId: string
): Promise<string> {
  const match: Omit<Match, "id"> = {
    requestId: request.id,
    teamAId: request.teamId,
    teamBId,
    matchType: request.matchType,
    skillLevel: request.skillLevel,
    date: request.preferredDate,
    time: request.preferredTime,
    locationName: request.suggestedLocation,
    latitude: request.latitude,
    longitude: request.longitude,
    status: "confirmed",
    chatRoomId: `match_${request.id}`,
    createdAt: new Date().toISOString()
  };
  const matchRef = await addDoc(collection(db, "matches"), match);
  await updateDoc(doc(db, "matchRequests", request.id), { status: "accepted" });
  return matchRef.id;
}

export async function listMyMatches(teamId: string): Promise<Match[]> {
  const asTeamA = query(collection(db, "matches"), where("teamAId", "==", teamId));
  const asTeamB = query(collection(db, "matches"), where("teamBId", "==", teamId));
  const [teamASnapshot, teamBSnapshot] = await Promise.all([getDocs(asTeamA), getDocs(asTeamB)]);
  return [...teamASnapshot.docs, ...teamBSnapshot.docs].map(
    (docSnap) => ({ id: docSnap.id, ...docSnap.data() }) as Match
  );
}
