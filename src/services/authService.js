import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const userCollection = collection(db, "users");

export const getAllUsers = async () => {
  const snapshot = await getDocs(userCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const register = async (name, email, password) => {
  await addDoc(userCollection, { name, email, password });
};
export const login = async (email, password) => {
  const snapshot = await getDocs(userCollection);
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const user = users.find(user => user.email === email && user.password === password);
    return user ? { id: user.id, name: user.name } : null;
  };
  

