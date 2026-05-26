import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from '../config/firebase';
import { registerForPushNotifications } from '../utils/notifications';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const token = await u.getIdToken();
        await AsyncStorage.setItem('auth_token', token);
        await setDoc(doc(db, 'users', u.uid), {
          email: u.email,
          isOnline: true,
          lastSeen: serverTimestamp(),
        }, { merge: true });
        // Register push notification
        await registerForPushNotifications(u.uid);
      } else {
        await AsyncStorage.removeItem('auth_token');
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // AUTO-LOGOUT 5 MENIT IDLE
  useEffect(() => {
    if (!user) return;
    let timer = null;

    const resetTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(async () => {
        await logout();
      }, 5 * 60 * 1000);
    };

    const subscription = AppState.addEventListener('change', async (state) => {
      if (state === 'active') {
        resetTimer();
        await updateDoc(doc(db, 'users', user.uid), {
          isOnline: true,
          lastSeen: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'users', user.uid), {
          isOnline: false,
          lastSeen: serverTimestamp(),
        });
        resetTimer();
      }
    });

    resetTimer();

    return () => {
      if (timer) clearTimeout(timer);
      subscription.remove();
    };
  }, [user]);

  const logout = async () => {
    if (user) {
      await updateDoc(doc(db, 'users', user.uid), {
        isOnline: false,
        lastSeen: serverTimestamp(),
      });
    }
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}