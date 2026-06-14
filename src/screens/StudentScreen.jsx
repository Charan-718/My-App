import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Animated,
  StatusBar,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const StudentScreen = ({
  studentRegNo,
  setStudentRegNo,
  isAdvertising,
  pulseAnim,
  formatTime,
  currentDateTime,
  goBack,
  stopAdvertising,
  startAdvertising,
  advertisingTimeLeft, // Add this prop
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
      <View style={[styles.header, { backgroundColor: '#4CAF50' }]}>
        <TouchableOpacity onPress={goBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🎓 Student Mode</Text>
        <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.studentCard}>
          <Text style={styles.cardTitle}>Your Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Registration Number</Text>
            <TextInput
              style={styles.textInput}
              value={studentRegNo}
              onChangeText={setStudentRegNo}
              placeholder="Enter your registration number"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <Animated.View style={[
          styles.advertisingCard,
          isAdvertising && { transform: [{ scale: pulseAnim }] }
        ]}>
          <Text style={styles.cardTitle}>
            {isAdvertising ? '📡 Broadcasting' : '📱 Ready to Broadcast'}
          </Text>
          
          <View style={styles.statusIndicator}>
            <View style={[
              styles.statusDot,
              { backgroundColor: isAdvertising ? '#4CAF50' : '#FF9800' }
            ]} />
            <Text style={styles.statusText}>
              {isAdvertising ? 'Advertising Active' : 'Ready to Start'}
            </Text>
          </View>

          {isAdvertising && (
            <View style={styles.advertisingInfo}>
              <Text style={styles.advertisingText}>✅ Your presence is being broadcasted</Text>
              <Text style={styles.advertisingSubtext}>Teachers can now detect your attendance</Text>
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.mainButton,
              { backgroundColor: isAdvertising ? '#FF5252' : '#4CAF50' }
            ]}
            onPress={isAdvertising ? stopAdvertising : startAdvertising}
            activeOpacity={0.8}
          >
            <Text style={styles.mainButtonText}>
              {isAdvertising ? 'Stop Broadcasting' : 'Start Broadcasting'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.instructionsCard}>
          <Text style={styles.cardTitle}>📋 Instructions</Text>
          <Text style={styles.instructionText}>
            1. Enter your registration number above{'\n'}
            2. Tap "Start Broadcasting" to advertise your presence{'\n'}
            3. Keep the app open during attendance session{'\n'}
            4. Your teacher will scan and record your attendance
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 20,
    zIndex: 1,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  studentCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  advertisingCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  instructionsCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F9F9F9',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  advertisingInfo: {
    backgroundColor: '#E8F5E8',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
  },
  advertisingText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2E7D32',
    marginBottom: 4,
  },
  advertisingSubtext: {
    fontSize: 14,
    color: '#4CAF50',
  },
  mainButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  mainButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  instructionText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
});

export default StudentScreen;