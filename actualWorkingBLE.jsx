// Use this code only if the remaining doesn't work



// import React, { useEffect, useState, useRef } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Platform,
//   PermissionsAndroid,
//   Alert,
//   Animated,
//   Dimensions,
//   StatusBar,
//   Modal,
//   TextInput,
//   ActivityIndicator,
//   // SafeAreaView,
// } from "react-native";
// import { SafeAreaView } from 'react-native-safe-area-context'
// import BLEAdvertiser from "react-native-ble-advertiser";
// import uuid from 'react-native-uuid';
// import { NativeEventEmitter, NativeModules } from "react-native";
// import { BleManager } from "react-native-ble-plx";
// import { Buffer } from 'buffer';

// const bleManager = new BleManager();
// const { width, height } = Dimensions.get('window');
// const SERVICE_UUID = "0000180D-0000-1000-8000-00805F9B34FB";

// export default function App() {
//   const [role, setRole] = useState(null);
//   const [studentUUID, setStudentUUID] = useState(SERVICE_UUID);
//   const [studentRegNo, setStudentRegNo] = useState("23B91A05T8");
//   const [isAdvertising, setIsAdvertising] = useState(false);
//   const [scanning, setScanning] = useState(false);
//   const [foundUUIDs, setFoundUUIDs] = useState([]);
//   const [hasPermissions, setHasPermissions] = useState(false);
//   const [scanProgress, setScanProgress] = useState(0);
//   const [showModal, setShowModal] = useState(false);
//   const [attendanceList, setAttendanceList] = useState([]);
//   const [currentDateTime, setCurrentDateTime] = useState(new Date());
  
//   // Animation references
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(-width)).current;
//   const pulseAnim = useRef(new Animated.Value(1)).current;
//   const scanProgressAnim = useRef(new Animated.Value(0)).current;

//   // Update current time
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentDateTime(new Date());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   // Entrance animation
//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 1000,
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   // Pulse animation for advertising
//   useEffect(() => {
//     if (isAdvertising) {
//       const pulse = () => {
//         Animated.sequence([
//           Animated.timing(pulseAnim, {
//             toValue: 1.1,
//             duration: 1000,
//             useNativeDriver: true,
//           }),
//           Animated.timing(pulseAnim, {
//             toValue: 1,
//             duration: 1000,
//             useNativeDriver: true,
//           }),
//         ]).start(pulse);
//       };
//       pulse();
//     }
//   }, [isAdvertising]);

//   const requestPermissions = async () => {
//     try {
//       if (Platform.OS === 'android') {
//         const apiLevel = Platform.Version;
//         let permissions = [];
        
//         if (apiLevel >= 31) {
//           permissions = [
//             PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
//             PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
//             PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
//             PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           ];
//         } else {
//           permissions = [
//             PermissionsAndroid.PERMISSIONS.BLUETOOTH,
//             PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADMIN,
//             PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           ];
//         }
        
//         const granted = await PermissionsAndroid.requestMultiple(permissions);
//         const allGranted = Object.values(granted).every(p => p === PermissionsAndroid.RESULTS.GRANTED);
//         setHasPermissions(allGranted);
//         return allGranted;
//       } else {
//         setHasPermissions(true);
//         return true;
//       }
//     } catch (err) {
//       console.error("Permission error:", err);
//       Alert.alert("Error", "Failed to get Bluetooth permissions");
//       return false;
//     }
//   };

//   useEffect(() => {
//     requestPermissions();
//     return () => {
//       if (isAdvertising) {
//         BLEAdvertiser.stopBroadcast().catch(() => {});
//       }
//       if (scanning) {
//         BLEAdvertiser.stopScan().catch(() => {});
//       }
//     };
//   }, []);

//   const startAdvertising = async () => {
//     if (!hasPermissions && !(await requestPermissions())) {
//       Alert.alert("Error", "Bluetooth permissions are required");
//       return;
//     }

//     if (!studentRegNo.trim()) {
//       Alert.alert("Error", "Please enter your registration number");
//       return;
//     }

//     try {
//       BLEAdvertiser.setCompanyId(0x00E0);
//       const regdBytes = Array.from(Buffer.from(studentRegNo, "utf8"));
      
//       await BLEAdvertiser.broadcast(studentUUID, regdBytes, {
//         advertiseMode: BLEAdvertiser.ADVERTISE_MODE_BALANCED,
//         txPowerLevel: BLEAdvertiser.ADVERTISE_TX_POWER_MEDIUM,
//         includeDeviceName: false,
//         includeTxPowerLevel: false,
//       });
      
//       console.log("Started advertising:", studentUUID);
//       setIsAdvertising(true);
//       Alert.alert("✅ Success", "Now advertising your presence for attendance!");
//     } catch (e) {
//       Alert.alert("❌ Error", "Failed to start advertising: " + e.message);
//     }
//   };

//   const stopAdvertising = async () => {
//     try {
//       await BLEAdvertiser.stopBroadcast();
//       setIsAdvertising(false);
//       Alert.alert("⏹️ Stopped", "Advertising stopped");
//     } catch (e) {
//       Alert.alert("Error", "Failed to stop advertising: " + e.message);
//     }
//   };

//   const scanForUUIDs = async () => {
//     if (!hasPermissions && !(await requestPermissions())) {
//       Alert.alert("Error", "Bluetooth permissions are required");
//       return;
//     }

//     setFoundUUIDs([]);
//     setScanning(true);
//     setScanProgress(0);

//     // Animate progress bar
//     Animated.timing(scanProgressAnim, {
//       toValue: 1,
//       duration: 20000,
//       useNativeDriver: false,
//     }).start();

//     try {
//       bleManager.startDeviceScan(null, { allowDuplicates: false }, (error, device) => {
//         if (error) {
//           console.error("Device scan error:", error);
//           return;
//         }

//         if (device.manufacturerData) {
//           try {
//             let decodedRegd;
            
//             if (Platform.OS === 'android') {
//               if (typeof device.manufacturerData === 'string') {
//                 const rawBytes = Buffer.from(device.manufacturerData, "base64");
//                 const payloadBytes = rawBytes.slice(2);
//                 decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//               }
//             } else {
//               if (Array.isArray(device.manufacturerData)) {
//                 const buffer = Buffer.from(device.manufacturerData);
//                 const payloadBytes = buffer.slice(2);
//                 decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//               } else if (typeof device.manufacturerData === 'object') {
//                 const values = Object.values(device.manufacturerData);
//                 const buffer = Buffer.from(values);
//                 const payloadBytes = buffer.slice(2);
//                 decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//               }
//             }

//             if (decodedRegd && decodedRegd.trim().length > 0) {
//               const studentData = {
//                 regNo: decodedRegd,
//                 deviceId: device.id,
//                 name: device.name || 'Unknown Device',
//                 timestamp: new Date().toLocaleTimeString(),
//                 rssi: device.rssi || 'Unknown'
//               };
              
//               setFoundUUIDs(prev => {
//                 const exists = prev.find(item => item.regNo === decodedRegd);
//                 if (!exists) {
//                   return [...prev, studentData];
//                 }
//                 return prev;
//               });
//             }
//           } catch (e) {
//             console.error("Error decoding manufacturerData:", e);
//           }
//         }
//       });
//     } catch (e) {
//       console.error("Device scan failed:", e);
//     }

//     setTimeout(() => {
//       bleManager.stopDeviceScan();
//       setScanning(false);
//       scanProgressAnim.setValue(0);
//       Alert.alert("🎯 Scan Complete", `Found ${foundUUIDs.length} students present`);
//     }, 20000);
//   };

//   const exportAttendance = () => {
//     const attendanceData = foundUUIDs.map(student => ({
//       ...student,
//       date: new Date().toDateString(),
//       status: 'Present'
//     }));
    
//     setAttendanceList(attendanceData);
//     setShowModal(true);
//   };

//   const formatTime = (date) => {
//     return date.toLocaleTimeString('en-US', { 
//       hour12: true, 
//       hour: '2-digit', 
//       minute: '2-digit',
//       second: '2-digit'
//     });
//   };

//   const RoleSelectionScreen = () => (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#6200EE" />
//       <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
//         <Text style={styles.headerTitle}>📱 BLE Attendance</Text>
//         <Text style={styles.headerSubtitle}>Smart Bluetooth-Based Attendance System</Text>
//         <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//       </Animated.View>

//       <Animated.View style={[styles.roleContainer, { transform: [{ translateX: slideAnim }] }]}>
//         <View style={styles.roleCard}>
//           <Text style={styles.roleCardTitle}>Select Your Role</Text>
          
//           <TouchableOpacity
//             style={[styles.roleButton, styles.studentButton]}
//             onPress={() => setRole("student")}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.roleButtonIcon}>🎓</Text>
//             <Text style={styles.roleButtonText}>Student</Text>
//             <Text style={styles.roleButtonSubtext}>Join attendance by advertising your presence</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.roleButton, styles.teacherButton]}
//             onPress={() => setRole("teacher")}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.roleButtonIcon}>👨‍🏫</Text>
//             <Text style={styles.roleButtonText}>Teacher</Text>
//             <Text style={styles.roleButtonSubtext}>Scan and record student attendance</Text>
//           </TouchableOpacity>
//         </View>

//         {!hasPermissions && (
//           <View style={styles.permissionWarning}>
//             <Text style={styles.permissionText}>⚠️ Bluetooth permissions required</Text>
//             <TouchableOpacity onPress={requestPermissions} style={styles.permissionButton}>
//               <Text style={styles.permissionButtonText}>Grant Permissions</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </Animated.View>
//     </SafeAreaView>
//   );

//   const StudentScreen = () => (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
//       <View style={[styles.header, { backgroundColor: '#4CAF50' }]}>
//         <TouchableOpacity onPress={() => setRole(null)} style={styles.backButton}>
//           <Text style={styles.backButtonText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>🎓 Student Mode</Text>
//         <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//       </View>

//       <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//         <View style={styles.studentCard}>
//           <Text style={styles.cardTitle}>Your Information</Text>
          
//           <View style={styles.inputContainer}>
//             <Text style={styles.inputLabel}>Registration Number</Text>
//             <TextInput
//               style={styles.textInput}
//               value={studentRegNo}
//               onChangeText={setStudentRegNo}
//               placeholder="Enter your registration number"
//               placeholderTextColor="#999"
//             />
//           </View>

//           <View style={styles.uuidContainer}>
//             <Text style={styles.inputLabel}>Device UUID</Text>
//             <Text style={styles.uuidText}>{studentUUID}</Text>
//           </View>
//         </View>

//         <Animated.View style={[
//           styles.advertisingCard,
//           isAdvertising && { transform: [{ scale: pulseAnim }] }
//         ]}>
//           <Text style={styles.cardTitle}>
//             {isAdvertising ? '📡 Broadcasting' : '📱 Ready to Broadcast'}
//           </Text>
          
//           <View style={styles.statusIndicator}>
//             <View style={[
//               styles.statusDot,
//               { backgroundColor: isAdvertising ? '#4CAF50' : '#FF9800' }
//             ]} />
//             <Text style={styles.statusText}>
//               {isAdvertising ? 'Advertising Active' : 'Ready to Start'}
//             </Text>
//           </View>

//           {isAdvertising && (
//             <View style={styles.advertisingInfo}>
//               <Text style={styles.advertisingText}>✅ Your presence is being broadcasted</Text>
//               <Text style={styles.advertisingSubtext}>Teachers can now detect your attendance</Text>
//             </View>
//           )}

//           <TouchableOpacity
//             style={[
//               styles.mainButton,
//               { backgroundColor: isAdvertising ? '#FF5252' : '#4CAF50' }
//             ]}
//             onPress={isAdvertising ? stopAdvertising : startAdvertising}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.mainButtonText}>
//               {isAdvertising ? 'Stop Broadcasting' : 'Start Broadcasting'}
//             </Text>
//           </TouchableOpacity>
//         </Animated.View>

//         <View style={styles.instructionsCard}>
//           <Text style={styles.cardTitle}>📋 Instructions</Text>
//           <Text style={styles.instructionText}>
//             1. Enter your registration number above{'\n'}
//             2. Tap "Start Broadcasting" to advertise your presence{'\n'}
//             3. Keep the app open during class{'\n'}
//             4. Your teacher will scan and record your attendance
//           </Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );

//   const TeacherScreen = () => (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
//       <View style={[styles.header, { backgroundColor: '#2196F3' }]}>
//         <TouchableOpacity onPress={() => setRole(null)} style={styles.backButton}>
//           <Text style={styles.backButtonText}>← Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>👨‍🏫 Teacher Mode</Text>
//         <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//       </View>

//       <View style={styles.content}>
//         <View style={styles.controlsCard}>
//           <Text style={styles.cardTitle}>Attendance Control</Text>
          
//           <View style={styles.statsRow}>
//             <View style={styles.statItem}>
//               <Text style={styles.statNumber}>{foundUUIDs.length}</Text>
//               <Text style={styles.statLabel}>Students Found</Text>
//             </View>
//             <View style={styles.statItem}>
//               <Text style={styles.statNumber}>{scanning ? 'Scanning...' : 'Ready'}</Text>
//               <Text style={styles.statLabel}>Status</Text>
//             </View>
//           </View>

//           {scanning && (
//             <View style={styles.progressContainer}>
//               <Animated.View
//                 style={[
//                   styles.progressBar,
//                   {
//                     width: scanProgressAnim.interpolate({
//                       inputRange: [0, 1],
//                       outputRange: ['0%', '100%']
//                     })
//                   }
//                 ]}
//               />
//             </View>
//           )}

//           <View style={styles.buttonRow}>
//             <TouchableOpacity
//               style={[
//                 styles.scanButton,
//                 { backgroundColor: scanning ? '#FF5252' : '#2196F3' }
//               ]}
//               onPress={scanning ? () => bleManager.stopDeviceScan() : scanForUUIDs}
//               activeOpacity={0.8}
//               disabled={scanning}
//             >
//               {scanning && <ActivityIndicator size="small" color="white" style={{ marginRight: 8 }} />}
//               <Text style={styles.scanButtonText}>
//                 {scanning ? 'Scanning...' : '🔍 Start Scan (20s)'}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.exportButton}
//               onPress={exportAttendance}
//               activeOpacity={0.8}
//               disabled={foundUUIDs.length === 0}
//             >
//               <Text style={styles.exportButtonText}>📋 Export</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.attendanceCard}>
//           <Text style={styles.cardTitle}>Student List</Text>
//           <ScrollView style={styles.studentList} showsVerticalScrollIndicator={false}>
//             {foundUUIDs.length === 0 ? (
//               <View style={styles.emptyState}>
//                 <Text style={styles.emptyStateIcon}>👥</Text>
//                 <Text style={styles.emptyStateText}>
//                   {scanning ? 'Scanning for students...' : 'No students found yet'}
//                 </Text>
//                 <Text style={styles.emptyStateSubtext}>
//                   {scanning ? 'Please wait...' : 'Start scanning to detect students'}
//                 </Text>
//               </View>
//             ) : (
//               foundUUIDs.map((student, index) => (
//                 <Animated.View
//                   key={index}
//                   style={[
//                     styles.studentItem,
//                     {
//                       opacity: fadeAnim,
//                       transform: [{
//                         translateY: fadeAnim.interpolate({
//                           inputRange: [0, 1],
//                           outputRange: [50, 0]
//                         })
//                       }]
//                     }
//                   ]}
//                 >
//                   <View style={styles.studentInfo}>
//                     <Text style={styles.studentRegNo}>{student.regNo}</Text>
//                     <Text style={styles.studentDetails}>
//                       Time: {student.timestamp} • Signal: {student.rssi}
//                     </Text>
//                   </View>
//                   <View style={styles.presentBadge}>
//                     <Text style={styles.presentText}>✅ Present</Text>
//                   </View>
//                 </Animated.View>
//               ))
//             )}
//           </ScrollView>
//         </View>
//       </View>

//       <Modal
//         visible={showModal}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <SafeAreaView style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>📊 Attendance Report</Text>
//             <TouchableOpacity onPress={() => setShowModal(false)}>
//               <Text style={styles.modalCloseText}>✕</Text>
//             </TouchableOpacity>
//           </View>
          
//           <ScrollView style={styles.modalContent}>
//             <Text style={styles.reportDate}>
//               Date: {new Date().toDateString()}
//             </Text>
//             <Text style={styles.reportTime}>
//               Generated at: {formatTime(new Date())}
//             </Text>
            
//             {attendanceList.map((student, index) => (
//               <View key={index} style={styles.reportItem}>
//                 <Text style={styles.reportRegNo}>{student.regNo}</Text>
//                 <Text style={styles.reportStatus}>{student.status}</Text>
//                 <Text style={styles.reportTime}>{student.timestamp}</Text>
//               </View>
//             ))}
//           </ScrollView>
//         </SafeAreaView>
//       </Modal>
//     </SafeAreaView>
//   );

//   // Main render logic
//   if (!role) return <RoleSelectionScreen />;
//   if (role === "student") return <StudentScreen />;
//   if (role === "teacher") return <TeacherScreen />;
  
//   return null;
// }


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
  controlsCard: {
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
  attendanceCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    flex: 1,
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
  uuidContainer: {
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    padding: 16,
  },
  uuidText: {
    fontSize: 12,
    color: '#2196F3',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2196F3',
    borderRadius: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scanButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  scanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  exportButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  exportButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  studentList: {
    maxHeight: 400,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  studentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  studentInfo: {
    flex: 1,
  },
  studentRegNo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 12,
    color: '#666',
  },
  presentBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  presentText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalCloseText: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  reportDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  reportTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  reportItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  reportRegNo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  reportStatus: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4CAF50',
    marginHorizontal: 16,
  },
})