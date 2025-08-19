// src/features/settings/AccountScreen.tsx
import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors } from '../../theme/tokens';
import { useUnifiedScale } from '../../utils/useUnifiedScale';
import Button from '../../components/common/Button';
import TestButton from '../../components/common/TestButton'

const SAVE_BAR_HEIGHT = 64;

export default function AccountScreen() {
  const { s } = useUnifiedScale();

  // Basit local state (sonra RHF/Zod’a taşıyabiliriz)
  const [name, setName] = useState('Dr. Ahmet Yılmaz');
  const [email, setEmail] = useState('ahmet.yilmaz@example.com');
  const [phone, setPhone] = useState('+90 555 123 45 67');
  const [city, setCity] = useState('Ankara');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: s(16),
          alignSelf: 'center',
          width: '100%',
          maxWidth: 640,
          paddingBottom: SAVE_BAR_HEIGHT + s(16),
        }}
      >
        {/* Kart 1: Hesap Ayarları */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Hesap Ayarları</Text>
          <View style={styles.cardDivider} />

          <Field label="İsim" helper="Tam adınız.">
            <Input value={name} onChangeText={setName} />
          </Field>

          <Field label="E-posta" helper="Hesap bildirimleri için e-posta adresiniz.">
            <Input
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
            />
          </Field>

          <Field label="Telefon" helper="İletişim için telefon numaranız.">
            <Input
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
            />
          </Field>

          <Field label="Şehir" helper="Yaşadığınız şehir.">
            <Input value={city} onChangeText={setCity} />
          </Field>
        </View>

        {/* Kart 2: Abonelik Bilgileri */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Abonelik Bilgileri</Text>
          <View style={styles.cardDivider} />

          <InfoRow label="Mevcut Plan" value="Premium Plan" helper="Aktif abonelik planınız." />
          <InfoRow label="Sonraki Yenileme" value="27 Temmuz 2026" helper="Aboneliğinizin bir sonraki yenileme tarihi." />
          <InfoRow
            label="Ödeme Yöntemi"
            helper="Kayıtlı ödeme yönteminiz."
            value="Visa **** 1234"
            action={
              <TestButton
              label='Yönetin'
              variant='Yonetin'>  
              </TestButton>    
            }
          />
          <InfoRow
            label="Planı Değiştir"
            helper="Abonelik planınızı yükseltin veya düşürün."
          />
          {/* Aksiyonlar */}
          <View style={{ marginTop: 12 ,alignItems: 'flex-start'}}>
            <TestButton
            label = 'Planları Görüntüleyin'
            variant='Planlar'
            >
            </TestButton>
        <InfoRow
            label="Aboneliği İptal Et"
            helper="Aboneliğinizi sonlandırın."
          />

            <View style={{ height: 8 }} />

            <TestButton
            label = 'Aboneliği İptal Edin'
            variant='IptalButton'
            >

            </TestButton>
          </View>
        </View>

        {/* Kart 3: Şifreyi Değiştir */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Şifreyi Değiştir</Text>
          <View style={styles.cardDivider} />
          <Text style={styles.helperText}>Hesap güvenliğiniz için şifrenizi güncelleyin.</Text>

          <View style={{marginTop: 10, height: 50, alignItems : 'flex-start'}}>
            <TestButton
            label='Şifreyi Değiştirin'
            variant='SoftButton'
            ></TestButton>
          </View>
        </View>
        <View style = {{justifyContent : 'flex-end',flexDirection: 'row',gap : 16}}>
            <TestButton
            label='İptal'
            variant='SoftButton'
            >
            </TestButton>
            <TestButton
            label='Değişiklikleri Kaydedin'
            variant='Planlar'
            ></TestButton>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ---------- Küçük parçalar ---------- */

function Field({
  label,
  helper,
  children,
}: React.PropsWithChildren<{ label: string; helper?: string }>) {
  return (
    <View style={{ marginTop: 12 }}>
      <Text style={styles.label}>{label}</Text>
      {helper ? <Text style={styles.helperText}>{helper}</Text> : null}
      <View style={{ height: 8 }} />
      {children}
    </View>
  );
}

function Input(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      {...props}
      placeholderTextColor="#9CA3AF"
      style={styles.input}
    />
  );
}

function InfoRow({
  label,
  value,
  helper,
  action,
}: {
  label: string;
  value?: string;
  helper?: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        {value ? <Text style={styles.infoValue}>{value}</Text> : null}
        {helper ? <Text style={styles.helperText}>{helper}</Text> : null}
      </View>
      {action}
    </View>
  );
}

/* ------------------------- Stiller ------------------------ */

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginTop: 12,
    marginBottom: 8,
  },

  label: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
  },
  helperText: {
    marginTop: 2,
    fontSize: 13,
    color: '#666666',
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    backgroundColor: colors.white,
    color: '#111827',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  infoValue: {
    marginTop: 12,
    fontSize: 14,
    color: '#111827',
  },
});
