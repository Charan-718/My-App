import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const RoleSelectionScreen = ({ 
  fadeAnim, 
  slideAnim, 
  currentDateTime, 
  formatTime, 
  hasPermissions, 
  requestPermissions, 
  setRole 
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.headerTitle}>📱 BLE Attendance</Text>
        <Text style={styles.headerSubtitle}>Smart Bluetooth-Based Attendance System</Text>
        <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
      </Animated.View>

      <Animated.View style={[styles.roleContainer, { transform: [{ translateX: slideAnim }] }]}>
        <View style={styles.roleCard}>
          <Text style={styles.roleCardTitle}>Select Your Role</Text>
          
          <TouchableOpacity
            style={[styles.roleButton, styles.studentButton]}
            onPress={() => setRole("student")}
            activeOpacity={0.8}
          >
            <Text style={styles.roleButtonIcon}>🎓</Text>
            <Text style={styles.roleButtonText}>Student</Text>
            <Text style={styles.roleButtonSubtext}>Join attendance by advertising your presence</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleButton, styles.teacherButton]}
            onPress={() => setRole("teacher")}
            activeOpacity={0.8}
          >
            <Text style={styles.roleButtonIcon}>👨‍🏫</Text>
            <Text style={styles.roleButtonText}>Teacher</Text>
            <Text style={styles.roleButtonSubtext}>Scan and record student attendance</Text>
          </TouchableOpacity>
        </View>

        {!hasPermissions && (
          <View style={styles.permissionWarning}>
            <Text style={styles.permissionText}>⚠️ Bluetooth permissions required</Text>
            <TouchableOpacity onPress={requestPermissions} style={styles.permissionButton}>
              <Text style={styles.permissionButtonText}>Grant Permissions</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#6200EE',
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
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  roleContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  roleCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  roleCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  roleButton: {
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  studentButton: {
    backgroundColor: '#4CAF50',
  },
  teacherButton: {
    backgroundColor: '#2196F3',
  },
  roleButtonIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  roleButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  roleButtonSubtext: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  permissionWarning: {
    backgroundColor: '#FFF3CD',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  permissionText: {
    color: '#856404',
    fontSize: 14,
    marginBottom: 10,
  },
  permissionButton: {
    backgroundColor: '#FFC107',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 15,
  },
  permissionButtonText: {
    color: '#212529',
    fontWeight: '500',
  },
});

export default RoleSelectionScreen;