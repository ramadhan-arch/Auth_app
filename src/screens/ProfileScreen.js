import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../contexts/AuthContext';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission diperlukan', 'Izinkan akses galeri dulu!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      Alert.alert('Sukses', 'Foto profil berhasil dipilih!');
    }
  };

  return (
    <View style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={pickImage}>
        {image ? (
          <Image
            source={{ uri: image }}
            style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 16 }}
          />
        ) : (
          <View style={{
            width: 120, height: 120, borderRadius: 60,
            backgroundColor: '#ccc', marginBottom: 16,
            alignItems: 'center', justifyContent: 'center'
          }}>
            <Text style={{ color: 'white', fontSize: 40 }}>👤</Text>
          </View>
        )}
      </TouchableOpacity>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>
        {user?.email}
      </Text>
      <TouchableOpacity
        onPress={pickImage}
        style={{
          backgroundColor: '#007AFF', padding: 12,
          borderRadius: 8, marginTop: 16
        }}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          Pilih Foto Profil
        </Text>
      </TouchableOpacity>
    </View>
  );
}