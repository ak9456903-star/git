
import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  getDocs, 
  Timestamp 
} from "firebase/firestore";

export type GenerationType = 'idea' | 'caption' | 'hashtag' | 'video';

export interface HistoryItem {
  id?: string;
  userId: string;
  type: GenerationType;
  topic: string;
  content: any;
  createdAt: any;
}

export async function saveToHistory(userId: string, type: GenerationType, topic: string, content: any) {
  try {
    const docRef = await addDoc(collection(db, "history"), {
      userId,
      type,
      topic,
      content,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
    return null;
  }
}

export async function getHistory(userId: string) {
  try {
    const q = query(
      collection(db, "history"), 
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as HistoryItem[];
  } catch (e) {
    console.error("Error getting history: ", e);
    return [];
  }
}
