import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhq3sGjz0N5inUnlW8up2WfIfris-jUAo",
  authDomain: "fir-demo-5580f.firebaseapp.com",
  projectId: "fir-demo-5580f",
  storageBucket: "fir-demo-5580f.appspot.com",  // đã sửa
  messagingSenderId: "114851793417",
  appId: "1:114851793417:web:71e430c3e47247a69406d8",
  measurementId: "G-TKQBPC4PK2"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
