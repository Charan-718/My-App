// import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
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
// } from "react-native";
// import { SafeAreaView } from 'react-native-safe-area-context'
// import BLEAdvertiser from "react-native-ble-advertiser";
// import { BleManager } from "react-native-ble-plx";
// import { Buffer } from 'buffer';

// // Create BleManager instance outside component to prevent recreation
// const bleManager = new BleManager();
// const { width } = Dimensions.get('window');
// const SERVICE_UUID = "0000180D-0000-1000-8000-00805F9B34FB";

// export default function App() {
//   // State declarations
//   const [role, setRole] = useState(null);
//   const [studentRegNo, setStudentRegNo] = useState("23B91A05T8");
//   const [isAdvertising, setIsAdvertising] = useState(false);
//   const [scanning, setScanning] = useState(false);
//   const [foundUUIDs, setFoundUUIDs] = useState([]);
//   const [hasPermissions, setHasPermissions] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [attendanceList, setAttendanceList] = useState([]);
  
//   // Refs for values that don't need re-renders
//   const scanTimeoutRef = useRef(null);
//   const currentDateTimeRef = useRef(new Date());
  
//   // Animation references
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(-width)).current;
//   const pulseAnim = useRef(new Animated.Value(1)).current;
//   const scanProgressAnim = useRef(new Animated.Value(0)).current;

//   // Memoized current date to prevent unnecessary re-renders
//   const [currentDateTime, setCurrentDateTime] = useState(() => new Date());

//   // Stable callback for permission request
//   const requestPermissions = useCallback(async () => {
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
//         const allGranted = Object.values(granted).every(
//           p => p === PermissionsAndroid.RESULTS.GRANTED
//         );
//         setHasPermissions(allGranted);
//         return allGranted;
//       }
//       setHasPermissions(true);
//       return true;
//     } catch (err) {
//       console.error("Permission error:", err);
//       Alert.alert("Error", "Failed to get Bluetooth permissions");
//       return false;
//     }
//   }, []);

//   // Initial setup - runs only once
//   useEffect(() => {
//     requestPermissions();
    
//     // Cleanup function
//     return () => {
//       if (isAdvertising) {
//         BLEAdvertiser.stopBroadcast().catch(() => {});
//       }
//       if (scanning) {
//         bleManager.stopDeviceScan();
//       }
//       if (scanTimeoutRef.current) {
//         clearTimeout(scanTimeoutRef.current);
//       }
//     };
//   }, [requestPermissions]);

//   // Update current time - optimized
//   useEffect(() => {
//     const timer = setInterval(() => {
//       const now = new Date();
//       currentDateTimeRef.current = now;
      
//       // Only update state if seconds changed to reduce re-renders
//       setCurrentDateTime(prev => {
//         if (prev.getSeconds() !== now.getSeconds()) {
//           return now;
//         }
//         return prev;
//       });
//     }, 1000);
    
//     return () => clearInterval(timer);
//   }, []);

//   // Entrance animation - runs only once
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
//   }, [fadeAnim, slideAnim]);

//   // Pulse animation for advertising
//   useEffect(() => {
//     if (!isAdvertising) {
//       pulseAnim.setValue(1);
//       return;
//     }

//     const pulse = Animated.loop(
//       Animated.sequence([
//         Animated.timing(pulseAnim, {
//           toValue: 1.1,
//           duration: 1000,
//           useNativeDriver: true,
//         }),
//         Animated.timing(pulseAnim, {
//           toValue: 1,
//           duration: 1000,
//           useNativeDriver: true,
//         }),
//       ])
//     );
    
//     pulse.start();
    
//     return () => pulse.stop();
//   }, [isAdvertising, pulseAnim]);

//   // Memoized advertising functions
//   const startAdvertising = useCallback(async () => {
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
      
//       await BLEAdvertiser.broadcast(SERVICE_UUID, regdBytes, {
//         advertiseMode: BLEAdvertiser.ADVERTISE_MODE_BALANCED,
//         txPowerLevel: BLEAdvertiser.ADVERTISE_TX_POWER_MEDIUM,
//         includeDeviceName: false,
//         includeTxPowerLevel: false,
//       });
      
//       setIsAdvertising(true);
//       Alert.alert("✅ Success", "Now advertising your presence for attendance!");
//     } catch (e) {
//       Alert.alert("❌ Error", "Failed to start advertising: " + e.message);
//     }
//   }, [hasPermissions, requestPermissions, studentRegNo]);

//   const stopAdvertising = useCallback(async () => {
//     try {
//       await BLEAdvertiser.stopBroadcast();
//       setIsAdvertising(false);
//       Alert.alert("⏹️ Stopped", "Advertising stopped");
//     } catch (e) {
//       Alert.alert("Error", "Failed to stop advertising: " + e.message);
//     }
//   }, []);

//   // Stable device scan handler
//   const deviceScanHandler = useCallback((error, device) => {
//     if (error) {
//       console.error("Device scan error:", error);
//       return;
//     }

//     if (device.manufacturerData) {
//       try {
//         let decodedRegd;
//         const manufacturerData = device.manufacturerData;
        
//         if (Platform.OS === 'android' && typeof manufacturerData === 'string') {
//           const rawBytes = Buffer.from(manufacturerData, "base64");
//           const payloadBytes = rawBytes.slice(2);
//           decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//         } else if (Array.isArray(manufacturerData)) {
//           const buffer = Buffer.from(manufacturerData);
//           const payloadBytes = buffer.slice(2);
//           decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//         } else if (typeof manufacturerData === 'object') {
//           const values = Object.values(manufacturerData);
//           const buffer = Buffer.from(values);
//           const payloadBytes = buffer.slice(2);
//           decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
//         }

//         if (decodedRegd?.trim() && decodedRegd.startsWith('23B91A')) {
//           const studentData = {
//             regNo: decodedRegd,
//             deviceId: device.id,
//             name: device.name || 'Unknown Device',
//             timestamp: new Date().toLocaleTimeString(),
//             rssi: device.rssi || 'Unknown'
//           };
          
//           setFoundUUIDs(prev => {
//             const exists = prev.find(item => item.regNo === decodedRegd);
//             return exists ? prev : [...prev, studentData];
//           });
//         }
//       } catch (e) {
//         console.error("Error decoding manufacturerData:", e);
//       }
//     }
//   }, []);

//   const scanForUUIDs = useCallback(async () => {
//     if (!hasPermissions && !(await requestPermissions())) {
//       Alert.alert("Error", "Bluetooth permissions are required");
//       return;
//     }

//     setFoundUUIDs([]);
//     setScanning(true);

//     Animated.timing(scanProgressAnim, {
//       toValue: 1,
//       duration: 60000,
//       useNativeDriver: false,
//     }).start();

//     try {
//       bleManager.startDeviceScan(null, { allowDuplicates: false }, deviceScanHandler);
//     } catch (e) {
//       console.error("Device scan failed:", e);
//       setScanning(false);
//       return;
//     }

//     scanTimeoutRef.current = setTimeout(() => {
//       bleManager.stopDeviceScan();
//       setScanning(false);
//       scanProgressAnim.setValue(0);
//       setFoundUUIDs(current => {
//         Alert.alert("🎯 Scan Complete", `Found ${current.length} students present`);
//         return current;
//       });
//     }, 60000);
//   }, [hasPermissions, requestPermissions, deviceScanHandler, scanProgressAnim]);

//   const stopScanning = useCallback(() => {
//     bleManager.stopDeviceScan();
//     setScanning(false);
//     scanProgressAnim.setValue(0);
//     if (scanTimeoutRef.current) {
//       clearTimeout(scanTimeoutRef.current);
//       scanTimeoutRef.current = null;
//     }
//   }, [scanProgressAnim]);

//   const exportAttendance = useCallback(() => {
//     const attendanceData = foundUUIDs.map(student => ({
//       ...student,
//       date: new Date().toDateString(),
//       status: 'Present'
//     }));
    
//     setAttendanceList(attendanceData);
//     setShowModal(true);
//   }, [foundUUIDs]);

//   const formatTime = useCallback((date) => {
//     return date.toLocaleTimeString('en-US', { 
//       hour12: true, 
//       hour: '2-digit', 
//       minute: '2-digit',
//       second: '2-digit'
//     });
//   }, []);

//   const goBack = useCallback(() => setRole(null), []);

//   // Memoized screens
//   const RoleSelectionScreen = useMemo(() => {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar barStyle="light-content" backgroundColor="#6200EE" />
//         <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
//           <Text style={styles.headerTitle}>📱 BLE Attendance</Text>
//           <Text style={styles.headerSubtitle}>Smart Bluetooth-Based Attendance System</Text>
//           <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//         </Animated.View>

//         <Animated.View style={[styles.roleContainer, { transform: [{ translateX: slideAnim }] }]}>
//           <View style={styles.roleCard}>
//             <Text style={styles.roleCardTitle}>Select Your Role</Text>
            
//             <TouchableOpacity
//               style={[styles.roleButton, styles.studentButton]}
//               onPress={() => setRole("student")}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.roleButtonIcon}>🎓</Text>
//               <Text style={styles.roleButtonText}>Student</Text>
//               <Text style={styles.roleButtonSubtext}>Join attendance by advertising your presence</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.roleButton, styles.teacherButton]}
//               onPress={() => setRole("teacher")}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.roleButtonIcon}>👨‍🏫</Text>
//               <Text style={styles.roleButtonText}>Teacher</Text>
//               <Text style={styles.roleButtonSubtext}>Scan and record student attendance</Text>
//             </TouchableOpacity>
//           </View>

//           {!hasPermissions && (
//             <View style={styles.permissionWarning}>
//               <Text style={styles.permissionText}>⚠️ Bluetooth permissions required</Text>
//               <TouchableOpacity onPress={requestPermissions} style={styles.permissionButton}>
//                 <Text style={styles.permissionButtonText}>Grant Permissions</Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </Animated.View>
//       </SafeAreaView>
//     );
//   }, [fadeAnim, slideAnim, formatTime, currentDateTime, hasPermissions, requestPermissions]);

//   const StudentScreen = useMemo(() => {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
//         <View style={[styles.header, { backgroundColor: '#4CAF50' }]}>
//           <TouchableOpacity onPress={goBack} style={styles.backButton}>
//             <Text style={styles.backButtonText}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>🎓 Student Mode</Text>
//           <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//         </View>

//         <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//           <View style={styles.studentCard}>
//             <Text style={styles.cardTitle}>Your Information</Text>
            
//             <View style={styles.inputContainer}>
//               <Text style={styles.inputLabel}>Registration Number</Text>
//               <TextInput
//                 style={styles.textInput}
//                 value={studentRegNo}
//                 onChangeText={setStudentRegNo}
//                 placeholder="Enter your registration number"
//                 placeholderTextColor="#999"
//               />
//             </View>

//             {/* <View style={styles.uuidContainer}>
//               <Text style={styles.inputLabel}>Device UUID</Text>
//               <Text style={styles.uuidText}>{SERVICE_UUID}</Text>
//             </View> */}
//           </View>

//           <Animated.View style={[
//             styles.advertisingCard,
//             isAdvertising && { transform: [{ scale: pulseAnim }] }
//           ]}>
//             <Text style={styles.cardTitle}>
//               {isAdvertising ? '📡 Broadcasting' : '📱 Ready to Broadcast'}
//             </Text>
            
//             <View style={styles.statusIndicator}>
//               <View style={[
//                 styles.statusDot,
//                 { backgroundColor: isAdvertising ? '#4CAF50' : '#FF9800' }
//               ]} />
//               <Text style={styles.statusText}>
//                 {isAdvertising ? 'Advertising Active' : 'Ready to Start'}
//               </Text>
//             </View>

//             {isAdvertising && (
//               <View style={styles.advertisingInfo}>
//                 <Text style={styles.advertisingText}>✅ Your presence is being broadcasted</Text>
//                 <Text style={styles.advertisingSubtext}>Teachers can now detect your attendance</Text>
//               </View>
//             )}

//             <TouchableOpacity
//               style={[
//                 styles.mainButton,
//                 { backgroundColor: isAdvertising ? '#FF5252' : '#4CAF50' }
//               ]}
//               onPress={isAdvertising ? stopAdvertising : startAdvertising}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.mainButtonText}>
//                 {isAdvertising ? 'Stop Broadcasting' : 'Start Broadcasting'}
//               </Text>
//             </TouchableOpacity>
//           </Animated.View>

//           <View style={styles.instructionsCard}>
//             <Text style={styles.cardTitle}>📋 Instructions</Text>
//             <Text style={styles.instructionText}>
//               1. Enter your registration number above{'\n'}
//               2. Tap "Start Broadcasting" to advertise your presence{'\n'}
//               3. Keep the app open during attendance session{'\n'}
//               4. Your teacher will scan and record your attendance
//             </Text>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     );
//   }, [studentRegNo, isAdvertising, pulseAnim, formatTime, currentDateTime, goBack, stopAdvertising, startAdvertising]);

//   const TeacherScreen = useMemo(() => {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
//         <View style={[styles.header, { backgroundColor: '#2196F3' }]}>
//           <TouchableOpacity onPress={goBack} style={styles.backButton}>
//             <Text style={styles.backButtonText}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>👨‍🏫 Teacher Mode</Text>
//           <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
//         </View>

//         <View style={styles.content}>
//           <View style={styles.controlsCard}>
//             <Text style={styles.cardTitle}>Attendance Control</Text>
            
//             <View style={styles.statsRow}>
//               <View style={styles.statItem}>
//                 <Text style={styles.statNumber}>{foundUUIDs.length}</Text>
//                 <Text style={styles.statLabel}>Students Found</Text>
//               </View>
//               <View style={styles.statItem}>
//                 <Text style={styles.statNumber}>{scanning ? 'Scanning...' : 'Ready'}</Text>
//                 <Text style={styles.statLabel}>Status</Text>
//               </View>
//             </View>

//             {scanning && (
//               <View style={styles.progressContainer}>
//                 <Animated.View
//                   style={[
//                     styles.progressBar,
//                     {
//                       width: scanProgressAnim.interpolate({
//                         inputRange: [0, 1],
//                         outputRange: ['0%', '100%']
//                       })
//                     }
//                   ]}
//                 />
//               </View>
//             )}

//             <View style={styles.buttonRow}>
//               <TouchableOpacity
//                 style={[
//                   styles.scanButton,
//                   { backgroundColor: scanning ? '#FF5252' : '#2196F3' }
//                 ]}
//                 onPress={scanning ? stopScanning : scanForUUIDs}
//                 activeOpacity={0.8}
//               >
//                 {scanning && <ActivityIndicator size="small" color="white" style={{ marginRight: 8 }} />}
//                 <Text style={styles.scanButtonText}>
//                   {scanning ? 'Stop Scanning' : '🔍 Start Scan (60s)'}
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[styles.exportButton, foundUUIDs.length === 0 && styles.exportButtonDisabled]}
//                 onPress={exportAttendance}
//                 activeOpacity={foundUUIDs.length === 0 ? 1 : 0.8}
//                 disabled={foundUUIDs.length === 0}
//               >
//                 <Text style={[styles.exportButtonText, foundUUIDs.length === 0 && styles.exportButtonTextDisabled]}>
//                   📋 Export
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <View style={styles.attendanceCard}>
//             <Text style={styles.cardTitle}>Student List</Text>
//             <ScrollView style={styles.studentList} showsVerticalScrollIndicator={false}>
//               {foundUUIDs.length === 0 ? (
//                 <View style={styles.emptyState}>
//                   <Text style={styles.emptyStateIcon}>👥</Text>
//                   <Text style={styles.emptyStateText}>
//                     {scanning ? 'Scanning for students...' : 'No students found yet'}
//                   </Text>
//                   <Text style={styles.emptyStateSubtext}>
//                     {scanning ? 'Please wait...' : 'Start scanning to detect students'}
//                   </Text>
//                 </View>
//               ) : (
//                 foundUUIDs.map((student, index) => (
//                   <View
//                     key={`${student.regNo}-${student.timestamp}-${index}`}
//                     style={styles.studentItem}
//                   >
//                     <View style={styles.studentInfo}>
//                       <Text style={styles.studentRegNo}>{student.regNo}</Text>
//                       <Text style={styles.studentDetails}>
//                         Time: {student.timestamp} • Signal: {student.rssi}
//                       </Text>
//                     </View>
//                     <View style={styles.presentBadge}>
//                       <Text style={styles.presentText}>✅ Present</Text>
//                     </View>
//                   </View>
//                 ))
//               )}
//             </ScrollView>
//           </View>
//         </View>

//         <Modal
//           visible={showModal}
//           animationType="slide"
//           presentationStyle="pageSheet"
//           onRequestClose={() => setShowModal(false)}
//         >
//           <SafeAreaView style={styles.modalContainer}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>📊 Attendance Report</Text>
//               <TouchableOpacity onPress={() => setShowModal(false)}>
//                 <Text style={styles.modalCloseText}>✕</Text>
//               </TouchableOpacity>
//             </View>
            
//             <ScrollView style={styles.modalContent}>
//               <Text style={styles.reportDate}>
//                 Date: {new Date().toDateString()}
//               </Text>
//               <Text style={styles.reportTime}>
//                 Generated at: {formatTime(new Date())}
//               </Text>
              
//               {attendanceList.map((student, index) => (
//                 <View key={index} style={styles.reportItem}>
//                   <Text style={styles.reportRegNo}>{student.regNo}</Text>
//                   <Text style={styles.reportStatus}>{student.status}</Text>
//                   <Text style={styles.reportTime}>{student.timestamp}</Text>
//                 </View>
//               ))}
//             </ScrollView>
//           </SafeAreaView>
//         </Modal>
//       </SafeAreaView>
//     );
//   }, [foundUUIDs, scanning, scanProgressAnim, showModal, attendanceList, formatTime, currentDateTime, goBack, scanForUUIDs, stopScanning, exportAttendance]);

//   // Render based on role
//   if (!role) return RoleSelectionScreen;
//   if (role === "student") return StudentScreen;
//   if (role === "teacher") return TeacherScreen;
  
//   return null;
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#6200EE',
//     paddingVertical: 20,
//     paddingHorizontal: 20,
//     alignItems: 'center',
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//   },
//   headerTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 4,
//   },
//   headerSubtitle: {
//     fontSize: 16,
//     color: 'rgba(255,255,255,0.8)',
//     marginBottom: 8,
//   },
//   timeText: {
//     fontSize: 14,
//     color: 'rgba(255,255,255,0.7)',
//   },
//   backButton: {
//     position: 'absolute',
//     left: 20,
//     top: 20,
//     zIndex: 1,
//   },
//   backButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   content: {
//     flex: 1,
//     padding: 16,
//   },
//   roleContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   roleCard: {
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 30,
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//   },
//   roleCardTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 30,
//     color: '#333',
//   },
//   roleButton: {
//     padding: 20,
//     borderRadius: 15,
//     marginVertical: 10,
//     alignItems: 'center',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 3,
//   },
//   studentButton: {
//     backgroundColor: '#4CAF50',
//   },
//   teacherButton: {
//     backgroundColor: '#2196F3',
//   },
//   roleButtonIcon: {
//     fontSize: 32,
//     marginBottom: 8,
//   },
//   roleButtonText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 4,
//   },
//   roleButtonSubtext: {
//     fontSize: 14,
//     color: 'rgba(255,255,255,0.8)',
//     textAlign: 'center',
//   },
//   permissionWarning: {
//     backgroundColor: '#FFF3CD',
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   permissionText: {
//     color: '#856404',
//     fontSize: 14,
//     marginBottom: 10,
//   },
//   permissionButton: {
//     backgroundColor: '#FFC107',
//     paddingHorizontal: 20,
//     paddingVertical: 8,
//     borderRadius: 15,
//   },
//   permissionButtonText: {
//     color: '#212529',
//     fontWeight: '500',
//   },
//   studentCard: {
//     backgroundColor: 'white',
//     borderRadius: 15,
//     padding: 20,
//     marginBottom: 16,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   advertisingCard: {
//     backgroundColor: 'white',
//     borderRadius: 15,
//     padding: 20,
//     marginBottom: 16,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   controlsCard: {
//     backgroundColor: 'white',
//     borderRadius: 15,
//     padding: 20,
//     marginBottom: 16,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   attendanceCard: {
//     backgroundColor: 'white',
//     borderRadius: 15,
//     padding: 20,
//     flex: 1,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   instructionsCard: {
//     backgroundColor: '#E3F2FD',
//     borderRadius: 15,
//     padding: 20,
//     marginBottom: 20,
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color: '#333',
//   },
//   inputContainer: {
//     marginBottom: 16,
//   },
//   inputLabel: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#666',
//     marginBottom: 8,
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 10,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     fontSize: 16,
//     backgroundColor: '#F9F9F9',
//   },
//   uuidContainer: {
//     backgroundColor: '#F0F0F0',
//     borderRadius: 10,
//     padding: 16,
//   },
//   uuidText: {
//     fontSize: 12,
//     color: '#2196F3',
//     fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
//   },
//   statusIndicator: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   statusDot: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     marginRight: 8,
//   },
//   statusText: {
//     fontSize: 16,
//     fontWeight: '500',
//     color: '#333',
//   },
//   advertisingInfo: {
//     backgroundColor: '#E8F5E8',
//     borderRadius: 10,
//     padding: 16,
//     marginBottom: 16,
//   },
//   advertisingText: {
//     fontSize: 16,
//     fontWeight: '500',
//     color: '#2E7D32',
//     marginBottom: 4,
//   },
//   advertisingSubtext: {
//     fontSize: 14,
//     color: '#4CAF50',
//   },
//   mainButton: {
//     paddingVertical: 16,
//     paddingHorizontal: 24,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   mainButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   instructionText: {
//     fontSize: 14,
//     color: '#1976D2',
//     lineHeight: 20,
//   },
//   statsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 20,
//   },
//   statItem: {
//     alignItems: 'center',
//   },
//   statNumber: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#2196F3',
//   },
//   statLabel: {
//     fontSize: 14,
//     color: '#666',
//   },
//   progressContainer: {
//     height: 4,
//     backgroundColor: '#E0E0E0',
//     borderRadius: 2,
//     marginBottom: 16,
//     overflow: 'hidden',
//   },
//   progressBar: {
//     height: '100%',
//     backgroundColor: '#2196F3',
//     borderRadius: 2,
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   scanButton: {
//     flex: 1,
//     flexDirection: 'row',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 8,
//   },
//   scanButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   exportButton: {
//     backgroundColor: '#4CAF50',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginLeft: 8,
//   },
//   exportButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   studentList: {
//     maxHeight: 400,
//   },
//   emptyState: {
//     alignItems: 'center',
//     paddingVertical: 40,
//   },
//   emptyStateIcon: {
//     fontSize: 48,
//     marginBottom: 16,
//   },
//   emptyStateText: {
//     fontSize: 16,
//     fontWeight: '500',
//     color: '#666',
//     marginBottom: 8,
//   },
//   emptyStateSubtext: {
//     fontSize: 14,
//     color: '#999',
//     textAlign: 'center',
//   },
//   studentItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#F8F9FA',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 8,
//     borderLeftWidth: 4,
//     borderLeftColor: '#4CAF50',
//   },
//   studentInfo: {
//     flex: 1,
//   },
//   studentRegNo: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 4,
//   },
//   studentDetails: {
//     fontSize: 12,
//     color: '#666',
//   },
//   presentBadge: {
//     backgroundColor: '#4CAF50',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 20,
//   },
//   presentText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   modalContainer: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E0E0E0',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   modalCloseText: {
//     fontSize: 24,
//     color: '#666',
//     fontWeight: 'bold',
//   },
//   modalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   reportDate: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 8,
//   },
//   reportTime: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 20,
//   },
//   reportItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#F8F9FA',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 8,
//   },
//   reportRegNo: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     flex: 1,
//   },
//   reportStatus: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#4CAF50',
//     marginHorizontal: 16,
//   },
// })




import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import {
  View,
  Alert,
  Animated,
  Dimensions,
  StatusBar,
  Platform,
  PermissionsAndroid,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context'
import BLEAdvertiser from "react-native-ble-advertiser";
import { BleManager } from "react-native-ble-plx";
import { Buffer } from 'buffer';

// Import screens
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import StudentScreen from './src/screens/StudentScreen';
import TeacherScreen from './src/screens/TeacherScreen';

// Create BleManager instance outside component to prevent recreation
const bleManager = new BleManager();
const { width } = Dimensions.get('window');
const SERVICE_UUID = "0000180D-0000-1000-8000-00805F9B34FB";

export default function App() {
  // State declarations
  const [role, setRole] = useState(null);
  const [studentRegNo, setStudentRegNo] = useState("23B91A6153");
  const [isAdvertising, setIsAdvertising] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [foundUUIDs, setFoundUUIDs] = useState([]);
  const [hasPermissions, setHasPermissions] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [attendanceList, setAttendanceList] = useState([]);
  
  // Refs for values that don't need re-renders
  const scanTimeoutRef = useRef(null);
  const currentDateTimeRef = useRef(new Date());
  
  // Animation references
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-width)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scanProgressAnim = useRef(new Animated.Value(0)).current;

  // Memoized current date to prevent unnecessary re-renders
  const [currentDateTime, setCurrentDateTime] = useState(() => new Date());

  // Stable callback for permission request
  const requestPermissions = useCallback(async () => {
    try {
      if (Platform.OS === 'android') {
        const apiLevel = Platform.Version;
        let permissions = [];
        
        if (apiLevel >= 31) {
          permissions = [
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          ];
        } else {
          permissions = [
            PermissionsAndroid.PERMISSIONS.BLUETOOTH,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADMIN,
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          ];
        }
        
        const granted = await PermissionsAndroid.requestMultiple(permissions);
        const allGranted = Object.values(granted).every(
          p => p === PermissionsAndroid.RESULTS.GRANTED
        );
        setHasPermissions(allGranted);
        return allGranted;
      }
      setHasPermissions(true);
      return true;
    } catch (err) {
      console.error("Permission error:", err);
      Alert.alert("Error", "Failed to get Bluetooth permissions");
      return false;
    }
  }, []);

  // Initial setup - runs only once
  useEffect(() => {
    requestPermissions();
    
    // Cleanup function
    return () => {
      if (isAdvertising) {
        BLEAdvertiser.stopBroadcast().catch(() => {});
      }
      if (scanning) {
        bleManager.stopDeviceScan();
      }
      if (scanTimeoutRef.current) {
        clearTimeout(scanTimeoutRef.current);
      }
    };
  }, [requestPermissions]);

  // Update current time - optimized
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      currentDateTimeRef.current = now;
      
      // Only update state if seconds changed to reduce re-renders
      setCurrentDateTime(prev => {
        if (prev.getSeconds() !== now.getSeconds()) {
          return now;
        }
        return prev;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Entrance animation - runs only once
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Pulse animation for advertising
  useEffect(() => {
    if (!isAdvertising) {
      pulseAnim.setValue(1);
      return;
    }

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    
    pulse.start();
    
    return () => pulse.stop();
  }, [isAdvertising, pulseAnim]);

  // Add new state for student timer
  const [advertisingTimeLeft, setAdvertisingTimeLeft] = useState(0);
  const advertisingTimerRef = useRef(null);

  // Memoized advertising functions
  const startAdvertising = useCallback(async () => {
    if (!hasPermissions && !(await requestPermissions())) {
      Alert.alert("Error", "Bluetooth permissions are required");
      return;
    }

    if (!studentRegNo.trim()) {
      Alert.alert("Error", "Please enter your registration number");
      return;
    }

    try {
      BLEAdvertiser.setCompanyId(0x00E0);
      const regdBytes = Array.from(Buffer.from(studentRegNo, "utf8"));
      
      await BLEAdvertiser.broadcast(SERVICE_UUID, regdBytes, {
        advertiseMode: BLEAdvertiser.ADVERTISE_MODE_BALANCED,
        txPowerLevel: BLEAdvertiser.ADVERTISE_TX_POWER_MEDIUM,
        includeDeviceName: false,
        includeTxPowerLevel: false,
      });
      
      setIsAdvertising(true);
      setAdvertisingTimeLeft(60); // Start with 60 seconds

      // Start countdown timer
      advertisingTimerRef.current = setInterval(() => {
        setAdvertisingTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(advertisingTimerRef.current);
            stopAdvertising(); // Auto-stop after 60 seconds
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      Alert.alert("✅ Success", "Now advertising your presence for 60 seconds!");
    } catch (e) {
      Alert.alert("❌ Error", "Failed to start advertising: " + e.message);
    }
  }, [hasPermissions, requestPermissions, studentRegNo, stopAdvertising]);

  const stopAdvertising = useCallback(async () => {
    try {
      await BLEAdvertiser.stopBroadcast();
      setIsAdvertising(false);
      setAdvertisingTimeLeft(0);

      // Clear the timer
      if (advertisingTimerRef.current) {
        clearInterval(advertisingTimerRef.current);
        advertisingTimerRef.current = null;
      }

      Alert.alert("⏹️ Stopped", "Advertising stopped");
    } catch (e) {
      Alert.alert("Error", "Failed to stop advertising: " + e.message);
    }
  }, []);

  // Add cleanup for student timer
  useEffect(() => {
    return () => {
      if (advertisingTimerRef.current) {
        clearInterval(advertisingTimerRef.current);
      }
    };
  }, []);

  // Stable device scan handler
  const deviceScanHandler = useCallback((error, device) => {
    if (error) {
      console.error("Device scan error:", error);
      return;
    }

    if (device.manufacturerData) {
      try {
        let decodedRegd;
        const manufacturerData = device.manufacturerData;
        
        if (Platform.OS === 'android' && typeof manufacturerData === 'string') {
          const rawBytes = Buffer.from(manufacturerData, "base64");
          const payloadBytes = rawBytes.slice(2);
          decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
        } else if (Array.isArray(manufacturerData)) {
          const buffer = Buffer.from(manufacturerData);
          const payloadBytes = buffer.slice(2);
          decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
        } else if (typeof manufacturerData === 'object') {
          const values = Object.values(manufacturerData);
          const buffer = Buffer.from(values);
          const payloadBytes = buffer.slice(2);
          decodedRegd = payloadBytes.toString("utf8").replace(/\0/g, "");
        }

        if (decodedRegd?.trim() && decodedRegd.startsWith('23B91A')) {
          const studentData = {
            regNo: decodedRegd,
            deviceId: device.id,
            name: device.name || 'Unknown Device',
            timestamp: new Date().toLocaleTimeString(),
            rssi: device.rssi || 'Unknown'
          };
          
          setFoundUUIDs(prev => {
            const exists = prev.find(item => item.regNo === decodedRegd);
            return exists ? prev : [...prev, studentData];
          });
        }
      } catch (e) {
        console.error("Error decoding manufacturerData:", e);
      }
    }
  }, []);

  const scanForUUIDs = useCallback(async () => {
    if (!hasPermissions && !(await requestPermissions())) {
      Alert.alert("Error", "Bluetooth permissions are required");
      return;
    }

    setFoundUUIDs([]);
    setScanning(true);

    Animated.timing(scanProgressAnim, {
      toValue: 1,
      duration: 60000,
      useNativeDriver: false,
    }).start();

    try {
      bleManager.startDeviceScan(null, { allowDuplicates: false }, deviceScanHandler);
    } catch (e) {
      console.error("Device scan failed:", e);
      setScanning(false);
      return;
    }

    scanTimeoutRef.current = setTimeout(() => {
      bleManager.stopDeviceScan();
      setScanning(false);
      scanProgressAnim.setValue(0);
      setFoundUUIDs(current => {
        Alert.alert("🎯 Scan Complete", `Found ${current.length} students present`);
        return current;
      });
    }, 60000);
  }, [hasPermissions, requestPermissions, deviceScanHandler, scanProgressAnim]);

  const stopScanning = useCallback(() => {
    bleManager.stopDeviceScan();
    setScanning(false);
    scanProgressAnim.setValue(0);
    if (scanTimeoutRef.current) {
      clearTimeout(scanTimeoutRef.current);
      scanTimeoutRef.current = null;
    }
  }, [scanProgressAnim]);

  const exportAttendance = useCallback(() => {
    const attendanceData = foundUUIDs.map(student => ({
      ...student,
      date: new Date().toDateString(),
      status: 'Present'
    }));
    
    setAttendanceList(attendanceData);
    setShowModal(true);
  }, [foundUUIDs]);

  const formatTime = useCallback((date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  }, []);

  const goBack = useCallback(() => setRole(null), []);

  // Render based on role
  if (!role) {
    return (
      <RoleSelectionScreen
        fadeAnim={fadeAnim}
        slideAnim={slideAnim}
        currentDateTime={currentDateTime}
        formatTime={formatTime}
        hasPermissions={hasPermissions}
        requestPermissions={requestPermissions}
        setRole={setRole}
      />
    );
  }
  
  if (role === "student") {
    return (
      <StudentScreen
        studentRegNo={studentRegNo}
        setStudentRegNo={setStudentRegNo}
        isAdvertising={isAdvertising}
        pulseAnim={pulseAnim}
        formatTime={formatTime}
        currentDateTime={currentDateTime}
        goBack={goBack}
        stopAdvertising={stopAdvertising}
        startAdvertising={startAdvertising}
        advertisingTimeLeft={advertisingTimeLeft} // Add this prop
      />
    );
  }
  
  if (role === "teacher") {
    return (
      <TeacherScreen
        foundUUIDs={foundUUIDs}
        scanning={scanning}
        scanProgressAnim={scanProgressAnim}
        showModal={showModal}
        attendanceList={attendanceList}
        formatTime={formatTime}
        currentDateTime={currentDateTime}
        goBack={goBack}
        scanForUUIDs={scanForUUIDs}
        stopScanning={stopScanning}
        exportAttendance={exportAttendance}
        setShowModal={setShowModal}
      />
    );
  }
  
  return null;
}