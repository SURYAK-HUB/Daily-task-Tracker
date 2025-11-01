import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyA...abcd",
  authDomain: "daily-task-tracker.firebaseapp.com",
  databaseURL: "https://daily-task-tracker-default-rtdb.firebaseio.com",
  projectId: "daily-task-tracker",
  storageBucket: "daily-task-tracker.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
