import {
  GoogleAuthProvider,
  UserCredential,
  createUserWithEmailAndPassword,
  signInWithCredential,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { User } from "@/types/firestore";

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const userData: User = {
    id: credential.user.uid,
    email,
    displayName,
    city: "Zürich",
    createdAt: new Date().toISOString()
  };
  await setDoc(doc(db, "users", credential.user.uid), userData);
  return credential;
}

export function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signInWithGoogle(idToken: string): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  const firebaseCredential = GoogleAuthProvider.credential(idToken);
  const credential = await signInWithCredential(auth, firebaseCredential);
  const userData: User = {
    id: credential.user.uid,
    email: credential.user.email ?? "",
    displayName: credential.user.displayName ?? "Team Manager",
    photoURL: credential.user.photoURL ?? undefined,
    city: "Zürich",
    createdAt: new Date().toISOString()
  };
  await setDoc(doc(db, "users", credential.user.uid), userData, { merge: true });
  return credential;
}
