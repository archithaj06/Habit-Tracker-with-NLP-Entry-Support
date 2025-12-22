import { db } from './firebaseConfig';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

// Function to save a parsed habit
export const saveHabit = async (userId: string, data: any) => {
  return await addDoc(collection(db, "users", userId, "habits"), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

// Function to listen to recent habits (Real-time)
export const subscribeToHabits = (userId: string, callback: (data: any[]) => void) => {
  const q = query(
    collection(db, "users", userId, "habits"),
    orderBy("createdAt", "desc"),
    limit(10)
  );
  return onSnapshot(q, (snapshot) => {
    const habits = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(habits);
  });
};