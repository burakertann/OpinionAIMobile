import { ChatMessage } from './chat.types';

const T0 = Date.now() - 1000 * 60 * 5; // 5 dk önce

// Orijinal sohbet (baş ağrısı konusu)
export const mockMessages1: ChatMessage[] = [
  { id: 'm8', role: 'user', content: 'Genelde öğleden sonra kahve içiyorum. SUUUUUUUUUUUUPERUZUNKELIMEWRAPTESTİİİİ', createdAt: T0 + 70_000 },
  { id: 'm7', role: 'assistant', content: 'Bağlantıya doğrudan erişemem ama özetlersen yardımcı olurum. 😊 Ayrıca kafein tüketimin nasıl?', createdAt: T0 + 60_000 },
  { id: 'm6', role: 'user', content: 'Link atsam bakar mısın? https://example.com/migren-bilgi', createdAt: T0 + 50_000 },
  { id: 'm5', role: 'assistant', content: 'Ön değerlendirme: migren olasılığı.\nTetikleyiciler: uyku düzensizliği, parlak ekran, susuzluk.\nKısa vadede: ekran molaları (20-20-20), su, karanlık ortam.', createdAt: T0 + 40_000 },
  { id: 'm4', role: 'user', content: 'Yaklaşık 3 saattir sürüyor. Alın bölgesinde daha yoğun.\nIşığa hassasiyet var, bulantı yok.', createdAt: T0 + 30_000 },
  { id: 'm3', role: 'assistant', content: 'Süresi, yeri ve eşlik eden belirtileri paylaşır mısın? (ör. bulantı, ışığa hassasiyet, ateş)', createdAt: T0 + 20_000 },
  { id: 'm2', role: 'user', content: 'Baş ağrım var; gün içinde özellikle ekran karşısında artıyor.', createdAt: T0 + 10_000 },
  { id: 'm1', role: 'assistant', content: 'Merhaba, bugün nasıl yardımcı olabilirim?', createdAt: T0 + 0 },
];

// 2. sohbet (kahve & yorgunluk)
export const mockMessages2: ChatMessage[] = [
  { id: 'c2-m3', role: 'user', content: 'Bugün çok yorgunum...', createdAt: T0 + 20_000 },
  { id: 'c2-m2', role: 'assistant', content: 'Bir mola vermek iyi gelebilir ☕', createdAt: T0 + 10_000 },
  { id: 'c2-m1', role: 'user', content: 'Sabah kahvemi içmedim, belki ondandır.', createdAt: T0 + 0 },
];

// 3. sohbet (yapay zeka soruları)
export const mockMessages3: ChatMessage[] = [
  { id: 'c3-m4', role: 'assistant', content: 'MMPose daha modern, transformer tabanlı bir yöntem.', createdAt: T0 + 30_000 },
  { id: 'c3-m3', role: 'user', content: 'MMPose mi yoksa OpenPose mu daha iyi?', createdAt: T0 + 20_000 },
  { id: 'c3-m2', role: 'assistant', content: 'Projende neye ihtiyaç duyduğuna bağlı olarak değişir.', createdAt: T0 + 10_000 },
  { id: 'c3-m1', role: 'user', content: 'Yapay zekayı projeme nasıl entegre edebilirim?', createdAt: T0 + 0 },
];
