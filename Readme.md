# Auth Praktikum - Pertemuan 9

## Identitas
Nama: Rizky Ramadhan
Nim: 2410501112
MataKuliah: Momile Lanjut
Kelas: A

## Deskripsi
Aplikasi React Native dengan Expo yang mengimplementasikan 
Authentication dan Authorization menggunakan Firebase.

## Fitur Praktikum
- Register dengan email dan password
- Email verification setelah register
- Login dengan email dan password
- Protected routes (Auth Stack dan App Stack)
- Password reset via email
- Biometric login (expo-local-authentication)
- Logout

## Fitur Tugas Mandiri: Auto-logout 5 Menit Idle

### Cara Kerja
Aplikasi akan otomatis logout jika pengguna tidak aktif 
selama 5 menit menggunakan AppState dan setTimeout.

### Teknologi
- AppState dari React Native untuk mendeteksi kondisi aplikasi
- setTimeout untuk memulai hitungan mundur
- Jika timer habis, user otomatis di-logout

## Catatan Biometric
Fitur biometric login sudah diimplementasikan menggunakan 
expo-local-authentication. Namun terdapat keterbatasan pada 
Expo Go sehingga prompt fingerprint tidak muncul saat testing. 
Fitur ini akan berjalan sempurna pada build APK native.

## Teknologi yang Digunakan
- React Native + Expo
- Firebase Authentication
- React Navigation
- AsyncStorage
- expo-local-authentication
- expo-secure-store

## Cara Menjalankan
1. Clone repository
2. npm install
3. npx expo start
4. Scan QR dengan Expo Go