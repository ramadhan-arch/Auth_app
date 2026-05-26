import React from 'react';
import { View, Text, Button } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12 }}>
        Selamat datang!
      </Text>
      <Text style={{ fontSize: 16, color: 'gray', marginBottom: 24 }}>
        {user?.email}
      </Text>
      <View style={{ marginBottom: 12 }}>
        <Button title="Buka Chat" onPress={() => navigation.navigate('Chat')} color="#007AFF" />
      </View>
      <View style={{ marginBottom: 12 }}>
        <Button title="Profil Saya" onPress={() => navigation.navigate('Profile')} color="green" />
      </View>
      <View style={{ marginBottom: 12 }}>
        <Button title="User Online" onPress={() => navigation.navigate('OnlineUsers')} color="orange" />
      </View>
      <Button title="Logout" onPress={logout} color="red" />
    </View>
  );
}