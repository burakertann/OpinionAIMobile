# React Native + TypeScript Mobile App

Mobil sağlık uygulaması için **React Native + Expo + TypeScript** ile geliştirilmiş **responsive arayüz**.  
> Not: Bu repo **yalnızca UI** içerir; backend entegrasyonu geliştirilmektedir.

## ✨ Özellikler
- ⚡ **Expo + TypeScript** yapısı  
- 📱 **Responsive** tasarım (farklı cihazlara uyum)  
- 🔐 **Giriş / Kayıt** ekranları  
- 💬 **Chat** ekranı (mesaj listesi + input bar)  
- 👤 **Profil** ekranı  
- 💳 **Abonelik (Subscription)** ekranları  
- 🎛️ Tema/Token yapısı ve yeniden kullanılabilir komponentler

## 🧰 Teknolojiler
- React Native, Expo, TypeScript  
- (Varsa) React Navigation, SVG, Reanimated vs.  
- (Varsa) Responsive util: `@raahimkhan23/react-native-responsive-utils`

## 🚀 Hızlı Başlangıç
```bash
# bağımlılıkları yükle
npm install
# veya
yarn

# projeyi başlat
npx expo start
```

## 📁 Proje Yapısı
```bash
src/
├─ components/         # ortak ve sayfa bileşenleri
├─ screens/            # Welcome, Auth, Chat, Profile, Sub vs.
├─ hooks/              # ekran mantıkları (useXxxLogic)
├─ constants/          # UI sabitleri (metinler, layout)
├─ theme/              # renkler, tipografi, spacing
└─ navigation/         # stack/tab yapıları
assets/                # ikonlar, SVG, görseller
README.md
```

## 🧪 UI Durumu

Bu proje UI prototipi olarak tasarlanmıştır.

İşlevler (giriş/abonelik gibi) geliştirilme aşamasındadır.
