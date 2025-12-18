# HabitQuest 

## 📋 Proje Hakkında

**HabitQuest**, alışkanlıklarınızı takip etmek için tasarlanmış oyunlaştırılmış (gamified) bir web uygulamasıdır. Bu uygulama, kullanıcıların günlük, haftalık ve aylık alışkanlıklarını yönetmesini ve tamamlamasını teşvik eder. Sistem, başarıların kilidini açma, seviye atlama ve XP kazanma mekanikleri ile kullanıcıları motive eder.

## ✨ Temel Özellikler

- 🎯 **Alışkanlık Yönetimi**: Günlük, haftalık ve aylık alışkanlıklar ekleyin ve yönetin
- 🎮 **Oyunlaştırma Sistemi**: 
  - XP (Experience Points) sistemi
  - Seviye atlama mekanizması
  - Başarı (Achievement) sistemi
  - Başarı rozetleri
- 👤 **Kullanıcı Profili**: Profilinizi özelleştirin, adınız, e-postanız ve avatarınızı belirleyin
- 📊 **İlerleme Takibi**: Alışkanlıkları tamamlama oranını ve ilerlemenizi görüntüleyin
- 🔥 **Seri (Streak)**: Alışkanlıkları art arda tamamlama serilerinizi takip edin
- 🌙 **Koyu Mod**: Koyu mod ve açık mod arasında geçiş yapın
- 💾 **Yerel Veri Saklama**: Verileriniz tarayıcı localStorage'ında güvenli şekilde saklanır

## 🛠️ Teknoloji Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Icons**: Lucide React
- **Styling**: CSS

## 🚀 Başlangıç

### Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn

### Kurulum Adımları

1. **Projeyi klonlayın**
   ```bash
   git clone <repository-url>
   cd habitquest---gamified-tracker
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   ```
   Uygulama genellikle `http://localhost:3000` adresinde açılacaktır.

4. **Üretim için derleyin**
   ```bash
   npm run build
   ```

5. **Derlenmiş sürümü önizleyin**
   ```bash
   npm run preview
   ```

## 📁 Proje Yapısı

```
habitquest---gamified-tracker/
├── components/              # React bileşenleri
│   ├── Header.tsx          # Başlık ve navigasyon
│   ├── HabitItem.tsx       # Tek alışkanlık öğesi
│   ├── AddHabitModal.tsx   # Alışkanlık ekleme modal'ı
│   ├── EditHabitModal.tsx  # Alışkanlık düzenleme modal'ı
│   ├── ProfileEditModal.tsx # Profil düzenleme modal'ı
│   ├── Login.tsx           # Giriş ekranı
│   ├── ProgressView.tsx    # İlerleme görünümü
│   ├── AchievementsView.tsx # Başarılar görünümü
│   ├── AchievementToast.tsx # Başarı bildirimleri
│   ├── LevelUpToast.tsx    # Seviye atlama bildirimleri
│   └── ProgressBar.tsx     # İlerleme çubuğu
├── App.tsx                 # Ana uygulama bileşeni
├── types.ts                # TypeScript tip tanımları
├── index.tsx               # React uygulamasının giriş noktası
├── index.html              # HTML şablonu
├── vite.config.ts          # Vite konfigürasyonu
├── tsconfig.json           # TypeScript konfigürasyonu
├── package.json            # Proje bağımlılıkları
└── metadata.json           # Proje metadata'sı
```

## 💡 Kullanım

1. **Uygulamayı Açın**: Tarayıcıda `http://localhost:3000` adresini açın
2. **Giriş Yapın**: Adınız ve e-postanızı girerek giriş yapın
3. **Alışkanlık Ekleyin**: "+" butonuna tıklayarak yeni alışkanlık ekleyin
4. **Alışkanlıkları Tamamlayın**: Alışkanlıkları kontrol ederek tamamlayın ve XP kazanın
5. **İlerlemeyi Takip Edin**: İlerleme sekmesinde seviye, XP ve istatistikleri görüntüleyin
6. **Başarıları Açın**: Başarılar sekmesinde farklı rozetleri kilidi açmaya çalışın

## 🎮 Oyunlaştırma Mekanikleri

- **XP Sistemi**: Her tamamlanan alışkanlık size XP kazandırır
- **Seviyeler**: Belirli bir XP eşiğine ulaştığınızda seviye atarsınız
- **Başarılar**: Çeşitli kriterleri yerine getirerek başarıları kilit açın:
  - Belirli bir seri (streak) ulaşma
  - Toplam alışkanlık sayısı
  - Belirli bir seviyeye ulaşma
  - Belirli bir XP miktarına ulaşma

## 💾 Veri Saklama

- Tüm veriler **localStorage** kullanılarak tarayıcıda saklanır
- Verileri yedeklemek için metadata.json dosyasını dışa aktarabilirsiniz
- Farklı cihazlarda senkronizasyon şu anda bulunmamaktadır (gelecek sürümlerde eklenebilir)

## 🎨 Temalar

- **Açık Mod**: Parlak, temiz arayüz
- **Koyu Mod**: Göz dostu, karanlık arayüz

Tema tercihleriniz otomatik olarak kaydedilir.

## 📱 Responsive Tasarım

Uygulama tüm cihazlarda (masaüstü, tablet, mobil) uyumlu şekilde çalışır.

## 🔮 Gelecek Özellikler

- Sosyal özellikleri (Arkadaş ekleme, başarı paylaşımı)
- Bulut senkronizasyonu
- Bildirimler
- İstatistiksel raporlar
- Özel güç-up'lar (Power-ups)

## 🐛 Hata Raporlaması

Bir hata bulursanız veya bir öneriniz varsa, lütfen bir issue açın.


## 👨‍💻 Geliştirici

HabitQuest, alışkanlık oluşturma ve oyunlaştırma kombinasyonuyla motivasyon sağlamak amacıyla geliştirilmiştir.



