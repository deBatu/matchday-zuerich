import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  where
} from "firebase/firestore";
import { db } from "./firebase";
import { Message } from "@/types/firestore";

export function subscribeToChat(
  chatRoomId: string,
  onData: (messages: Message[]) => void
): () => void {
  const q = query(
    collection(db, "messages"),
    where("chatRoomId", "==", chatRoomId),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(
      (docSnap) => ({ id: docSnap.id, ...docSnap.data() }) as Message
    );
    onData(messages);
  });
}

export async function sendChatMessage(
  chatRoomId: string,
  senderId: string,
  text: string
): Promise<void> {
  await addDoc(collection(db, "messages"), {
    chatRoomId,
    senderId,
    text,
    createdAt: new Date().toISOString()
  });
}
