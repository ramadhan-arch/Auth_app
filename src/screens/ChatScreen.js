import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import {
  collection, addDoc, onSnapshot,
  orderBy, query, serverTimestamp
} from 'firebase/firestore';
import * as Notifications from 'expo-notifications';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { sendLocalNotification } from '../utils/notifications';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const { user } = useAuth();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    const q = query(
      collection(db, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));

      // Kirim notifikasi kalau ada pesan baru dari orang lain
      if (!isFirstLoad.current) {
        const lastMsg = msgs[msgs.length - 1];
        if (lastMsg && lastMsg.senderId !== user.uid) {
          sendLocalNotification(
            'Pesan baru dari ' + lastMsg.senderEmail,
            lastMsg.text
          );
        }
      }

      isFirstLoad.current = false;
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      await addDoc(collection(db, 'messages'), {
        text: text.trim(),
        senderId: user.uid,
        senderEmail: user.email,
        timestamp: serverTimestamp(),
      });
      setText('');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  const renderItem = ({ item }) => {
    const isMe = item.senderId === user.uid;
    return (
      <View style={{
        alignSelf: isMe ? 'flex-end' : 'flex-start',
        backgroundColor: isMe ? '#007AFF' : '#E5E5EA',
        padding: 10,
        borderRadius: 12,
        marginVertical: 4,
        marginHorizontal: 10,
        maxWidth: '75%',
      }}>
        {!isMe && (
          <Text style={{ fontSize: 11, color: '#666', marginBottom: 2 }}>
            {item.senderEmail}
          </Text>
        )}
        <Text style={{ color: isMe ? 'white' : 'black' }}>
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, marginBottom: 30 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={{ flex: 1, paddingTop: 10 }}
      />
      <View style={{
        flexDirection: 'row',
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#ccc',
        alignItems: 'center',
      }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Ketik pesan..."
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 20,
            paddingHorizontal: 15,
            paddingVertical: 8,
            marginRight: 8,
          }}
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={{
            backgroundColor: '#007AFF',
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 8,
          }}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Kirim</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}