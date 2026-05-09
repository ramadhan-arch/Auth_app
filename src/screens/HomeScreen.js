import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat datang!</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <Button title="Logout" onPress={logout} color="red"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  email: { fontSize: 16, color: 'gray', marginBottom: 24 },
  info: { fontSize: 14, color: '#888', marginBottom: 32, textAlign: 'center' },
});