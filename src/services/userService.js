import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const userCollection = collection(db, "users");

export const getAllUsers = async () => {
  const snapshot = await getDocs(userCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addUser = async (name) => {
  await addDoc(userCollection, { name });
};
