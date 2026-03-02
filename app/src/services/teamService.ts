import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "./firebase";
import { Team, TeamFilters } from "@/types/firestore";

export async function createTeam(team: Omit<Team, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "teams"), team);
  await setDoc(doc(db, "users", team.ownerId), { teamId: ref.id }, { merge: true });
  return ref.id;
}

export async function uploadTeamLogo(ownerId: string, localUri: string): Promise<string> {
  const response = await fetch(localUri);
  const blob = await response.blob();
  const logoRef = ref(storage, `teamLogos/${ownerId}/${Date.now()}.jpg`);
  await uploadBytes(logoRef, blob);
  return getDownloadURL(logoRef);
}

export async function updateTeam(teamId: string, partial: Partial<Team>): Promise<void> {
  await updateDoc(doc(db, "teams", teamId), partial as never);
}

export async function getNearbyTeams(filters: TeamFilters): Promise<Team[]> {
  const constraints = [where("city", "==", "Zürich")];
  if (filters.skillLevel) {
    constraints.push(where("skillLevel", "==", filters.skillLevel));
  }
  if (filters.matchType) {
    constraints.push(where("preferredMatchTypes", "array-contains", filters.matchType));
  }
  const teamsQuery = query(collection(db, "teams"), ...constraints);
  const snapshot = await getDocs(teamsQuery);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() } as Team));
}
