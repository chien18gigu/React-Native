import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AVAILABLE_DATES, SERVICES, TIME_SLOTS } from './data/services';
import HomeScreen from './screens/HomeScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import BookingScreen from './screens/BookingScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

export default function App() {
  const [stack, setStack] = useState(['Home']);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[0].key);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState('A Chiến');
  const [errorMessage, setErrorMessage] = useState('');

  const currentScreen = stack[stack.length - 1];

  const pushScreen = (screenName) => {
    setStack((prev) => [...prev, screenName]);
  };

  const popScreen = () => {
    setErrorMessage('');
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const handleSelectService = (service) => {
    setSelectedService(service);
    pushScreen('Detail');
  };

  const handleConfirmBooking = () => {
    if (!customerName.trim()) {
      setErrorMessage('Vui lòng nhập tên khách hàng trước khi xác nhận.');
      return;
    }
    setErrorMessage('');
    pushScreen('Confirmation');
  };

  const titles = {
    Home: 'Trang chủ dịch vụ',
    Detail: 'Chi tiết dịch vụ',
    Booking: 'Đặt lịch hẹn',
    Confirmation: 'Xác nhận đặt lịch',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        {stack.length > 1 ? (
          <Pressable onPress={popScreen} style={styles.backHeaderBtn}>
            <Text style={styles.backHeaderText}>← Quay lại</Text>
          </Pressable>
        ) : (
          <View style={styles.placeholder} />
        )}
        <Text style={styles.headerTitle}>{titles[currentScreen]}</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.body}>
        {currentScreen === 'Home' && (
          <HomeScreen services={SERVICES} onSelectService={handleSelectService} />
        )}

        {currentScreen === 'Detail' && (
          <ServiceDetailScreen
            service={selectedService}
            onBack={popScreen}
            onBookNow={() => pushScreen('Booking')}
          />
        )}

        {currentScreen === 'Booking' && (
          <BookingScreen
            service={selectedService}
            dates={AVAILABLE_DATES}
            slots={TIME_SLOTS}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            customerName={customerName}
            errorMessage={errorMessage}
            onSelectDate={setSelectedDate}
            onSelectSlot={setSelectedSlot}
            onChangeName={(text) => {
              setCustomerName(text);
              if (errorMessage) setErrorMessage('');
            }}
            onConfirm={handleConfirmBooking}
            onBack={popScreen}
          />
        )}

        {currentScreen === 'Confirmation' && (
          <ConfirmationScreen
            service={selectedService}
            date={selectedDate}
            time={selectedSlot}
            customerName={customerName.trim()}
            onChangeBooking={popScreen}
            onGoHome={() => setStack(['Home'])}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backHeaderBtn: { minWidth: 76 },
  backHeaderText: { color: '#93c5fd', fontSize: 14, fontWeight: '700' },
  headerTitle: { color: '#ffffff', fontSize: 17, fontWeight: '800' },
  placeholder: { minWidth: 76 },
  body: { flex: 1 },
});
