import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBMjsANuJYqPz1JYH72nirB8Y_rrSavlLU",
  authDomain: "rizkyramadhan-22ece.firebaseapp.com",
  projectId: "rizkyramadhan-22ece",
  storageBucket: "rizkyramadhan-22ece.firebasestorage.app",
  messagingSenderId: "320628852472",
  appId: "1:320628852472:web:dd79a2dee8aa6115f7dd0d",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);