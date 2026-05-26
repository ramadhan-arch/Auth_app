# Auth Praktikum - Pertemuan 9 & Minggu 11

## Identitas
Nama: Rizky Ramadhan
Nim: 2410501112
Kelas: A

## Pertemuan 9 - Authentication & Authorization

### Fitur
- Register dengan email dan password
- Email verification
- Login dengan email dan password
- Protected routes
- Password reset via email
- Biometric login (expo-local-authentication)
- Logout

### Tugas Mandiri: Auto-logout 5 Menit Idle
Aplikasi otomatis logout setelah user tidak aktif 5 menit
menggunakan AppState dan setTimeout.

---

## Minggu 11 - Firebase Integration

### Fitur
- Real-time chat menggunakan Firestore onSnapshot
- Upload foto profil dari galeri
- Online status user real-time
- Push notification saat pesan masuk

### Catatan
Beberapa fitur seperti remote push notification dan 
biometric login memerlukan development build APK 
karena keterbatasan Expo Go SDK 53.

---

## Teknologi
- React Native + Expo
- Firebase Authentication
- Firebase Firestore
- React Navigation
- expo-image-picker
- expo-notifications
- AsyncStorage
- expo-local-authentication

## Cara Menjalankan
1. Clone repository
2. npm install
3. npx expo start
4. Scan QR dengan Expo Go