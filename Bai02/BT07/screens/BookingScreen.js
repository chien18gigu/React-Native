import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';

export default function BookingScreen({
  service,
  dates,
  slots,
  selectedDate,
  selectedSlot,
  customerName,
  errorMessage,
  onSelectDate,
  onSelectSlot,
  onChangeName,
  onConfirm,
  onBack,
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.serviceBanner}>
        <Text style={styles.labelSmall}>Dịch vụ đang đặt</Text>
        <Text style={styles.serviceName}>{service?.name}</Text>
        <Text style={styles.serviceMeta}>
          {service?.duration} • {service?.price}
        </Text>
      </View>

      <DateSelector
        dates={dates}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
      />

      <TimeSlot
        slots={slots}
        selectedSlot={selectedSlot}
        onSelectSlot={onSelectSlot}
      />

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Tên khách hàng</Text>
        <TextInput
          style={styles.input}
          value={customerName}
          onChangeText={onChangeName}
          placeholder="Nhập họ và tên (ví dụ: A Chiến)"
          placeholderTextColor="#94a3b8"
        />
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
      </View>

      <Pressable style={styles.confirmBtn} onPress={onConfirm}>
        <Text style={styles.confirmText}>Xác nhận</Text>
      </Pressable>

      <Pressable style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>← Quay lại chi tiết</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 28 },
  serviceBanner: {
    backgroundColor: '#eff6ff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    marginBottom: 16,
  },
  labelSmall: { fontSize: 11, fontWeight: '700', color: '#1d4ed8' },
  serviceName: { fontSize: 16, fontWeight: '800', color: '#0f172a', marginTop: 2 },
  serviceMeta: { fontSize: 13, color: '#475569', marginTop: 4 },
  inputGroup: { marginBottom: 18 },
  label: { fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0f172a',
  },
  error: { color: '#dc2626', fontSize: 12, fontWeight: '600', marginTop: 6 },
  confirmBtn: {
    backgroundColor: '#16a34a',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  confirmText: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
  backBtn: {
    backgroundColor: '#ffffff',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  backText: { color: '#334155', fontSize: 14, fontWeight: '700' },
});
