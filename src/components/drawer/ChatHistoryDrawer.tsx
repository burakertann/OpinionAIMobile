import React, { memo, ReactNode } from 'react';
import {
  Dimensions, View, Text, TouchableOpacity, FlatList, StyleSheet, ViewStyle
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export type ConversationMeta = {
  id: string;
  title: string;
  lastMsg: string;
  updatedAt: number; // timestamp
};

type Props = {
  /** Açık/kapalı kontrolü (controlled component) */
  visible: boolean;

  /** Backdrop tık, X butonu, pan vb. ile kapanma tetikleyicisi */
  onClose: () => void;

  /** Geçmiş sohbetler listesi */
  items: ConversationMeta[];

  /** Bir konuşma seçildiğinde tetiklenir */
  onSelect: (id: string) => void;

  /** Drawer genişliği: px ya da yüzde string.
   *  Varsayılan: ekranın ~%58’i */
  width?: number | string;

  /** Üst slot — başlık, “Yeni Sohbet” butonu vs. */
  header?: ReactNode;

  /** Alt slot — ek aksiyonlar */
  footer?: ReactNode;

  /** Sağa kaydırarak kapamayı aç/kapat (Adım 8’de kullanacağız) */
  enablePanToClose?: boolean;

  /** İsteğe bağlı kök stil override (ileride sheet’e uygulanacak) */
  style?: ViewStyle;
};

const DEFAULT_WIDTH_RATIO = 0.58;

function normalizeWidth(widthProp?: number | string) {
  const sw = Dimensions.get('window').width;
  if (widthProp == null) return Math.round(sw * DEFAULT_WIDTH_RATIO);
  if (typeof widthProp === 'number') return widthProp;
  // yüzde string ise: "60%" -> 0.6 * sw
  if (widthProp.endsWith('%')) {
    const pct = Number(widthProp.replace('%', '')) / 100;
    return Math.round(sw * (isNaN(pct) ? DEFAULT_WIDTH_RATIO : pct));
  }
  // bilinmiyorsa px gibi davran
  const n = Number(widthProp);
  return isNaN(n) ? Math.round(sw * DEFAULT_WIDTH_RATIO) : n;
}

function formatWhen(t: number) {
  const diff = Date.now() - t;
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'şimdi';
  if (m < 60) return `${m} dk`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} sa`;
  const d = Math.floor(h / 24);
  if (d === 1) return 'Dün';
  return `${d} gün`;
}

const ChatHistoryDrawer = memo(function ChatHistoryDrawer({
  visible,
  onClose,
  items,
  onSelect,
  width,
  header,
  footer,
  enablePanToClose = true,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  const sheetWidth = normalizeWidth(width);

  // 🔹 Adım 2’de sadece API’yi belirliyoruz; görünüm/animasyon yok.
  // Bu yüzden şimdilik görünür değilse hiçbir şey render etmiyoruz.
  if (!visible) return null;

  // 🔜 Adım 3’te:
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="box-none"
    >
        {/* Backdrop */}
        <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={styles.backdrop}
        />
        {/* Sheet */}
        <View
            style={[
            styles.sheet,
            {
                width: sheetWidth,
                paddingTop: insets.top + 8,
                paddingBottom: insets.bottom + 8,
            },
            style,
            ]}
        >
            {/* Header slot */}
            {header ?? (
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Geçmiş Vakalar</Text>
                </View>
            )}
            {/* Liste */}
            <FlatList
                data={items}
                keyExtractor={(it) => it.id}
                contentContainerStyle={{ paddingBottom: 8 }}
                ItemSeparatorComponent={() => <View style={styles.sep} />}
                renderItem={({ item }) => (
                    <TouchableOpacity
                    style={styles.item}
                    onPress={() => {
                        onSelect(item.id);
                        onClose();
                    }}
                    >
                    <View style={{ flex: 1 }}>
                        <Text numberOfLines={1} style={styles.title}>
                        {item.title}
                        </Text>
                        <Text numberOfLines={1} style={styles.lastMsg}>
                        {item.lastMsg}
                        </Text>
                    </View>
                    <Text style={styles.time}>{formatWhen(item.updatedAt)}</Text>
                    </TouchableOpacity>
                )}
            />
            {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
    </View>
  );

});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 0,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    paddingHorizontal: 12,
  },
  header: {
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  sep: {
    height: 1,
    backgroundColor: '#c6c6c6ff',
    marginVertical: 6,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  title: {
    fontWeight: '600',
    fontSize: 15,
  },
  lastMsg: {
    color: '#555',
    marginTop: 5,
  },
  time: {
    marginLeft: 8,
    fontSize: 12,
    color: '#888',
  },
  footer: {
    paddingTop: 8,
  },
});

export default ChatHistoryDrawer;


