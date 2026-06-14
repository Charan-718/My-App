// import React from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Modal,
//   ActivityIndicator,
//   Animated,
//   StatusBar,
// } from "react-native";
// import { SafeAreaView } from 'react-native-safe-area-context';

// const TeacherScreen = ({
//   foundUUIDs,
//   scanning,
//   scanProgressAnim,
//   showModal,
//   attendanceList,
//   formatTime,
//   currentDateTime,
//   goBack,
//   scanForUUIDs,
//   stopScanning,
//   exportAttendance,
//   setShowModal,
// }) => {
//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
//       <View style={[styles.header, { backgroundColor: '#2196F3' }]}>
//         <TouchableOpacity onPress={goBack} style={styles.backButton}>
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
//               onPress={scanning ? stopScanning : scanForUUIDs}
//               activeOpacity={0.8}
//             >
//               {scanning && <ActivityIndicator size="small" color="white" style={{ marginRight: 8 }} />}
//               <Text style={styles.scanButtonText}>
//                 {scanning ? 'Stop Scanning' : '🔍 Start Scan (60s)'}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.exportButton, foundUUIDs.length === 0 && styles.exportButtonDisabled]}
//               onPress={exportAttendance}
//               activeOpacity={foundUUIDs.length === 0 ? 1 : 0.8}
//               disabled={foundUUIDs.length === 0}
//             >
//               <Text style={[styles.exportButtonText, foundUUIDs.length === 0 && styles.exportButtonTextDisabled]}>
//                 📋 Export
//               </Text>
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
//                 <View
//                   key={`${student.regNo}-${student.timestamp}-${index}`}
//                   style={styles.studentItem}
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
//                 </View>
//               ))
//             )}
//           </ScrollView>
//         </View>
//       </View>

//       <Modal
//         visible={showModal}
//         animationType="slide"
//         presentationStyle="pageSheet"
//         onRequestClose={() => setShowModal(false)}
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
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#2196F3',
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
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color: '#333',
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
//   exportButtonDisabled: {
//     backgroundColor: '#E0E0E0',
//   },
//   exportButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   exportButtonTextDisabled: {
//     color: '#9E9E9E',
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
// });

// export default TeacherScreen;



import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  ActivityIndicator,
  Animated,
  StatusBar,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { studentsBySection, getAvailableSections, getStudentsBySection } from '../data/studentsData';

const TeacherScreen = ({
  foundUUIDs,
  scanning,
  scanProgressAnim,
  showModal,
  attendanceList,
  formatTime,
  currentDateTime,
  goBack,
  scanForUUIDs,
  stopScanning,
  exportAttendance,
  setShowModal,
}) => {
  const [selectedSection, setSelectedSection] = useState("AIML-A");
  const [showSectionModal, setShowSectionModal] = useState(false);

  const sections = getAvailableSections();
  const classStudents = getStudentsBySection(selectedSection);
  
  // Combine class students with attendance data
  const studentsWithAttendance = classStudents.map(student => {
    const isPresent = foundUUIDs.some(found => found.regNo === student.regNo);
    const foundStudent = foundUUIDs.find(found => found.regNo === student.regNo);
    
    return {
      ...student,
      isPresent,
      timestamp: foundStudent?.timestamp || '',
      rssi: foundStudent?.rssi || ''
    };
  });

  const presentCount = studentsWithAttendance.filter(s => s.isPresent).length;
  const totalCount = studentsWithAttendance.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
      <View style={[styles.header, { backgroundColor: '#2196F3' }]}>
        <TouchableOpacity onPress={goBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>👨‍🏫 Teacher Mode</Text>
        <Text style={styles.timeText}>{formatTime(currentDateTime)}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.controlsCard}>
          <View style={styles.controlsHeader}>
            <Text style={styles.cardTitle}>Attendance Control</Text>
            <TouchableOpacity 
              style={styles.sectionDropdown}
              onPress={() => setShowSectionModal(true)}
            >
              <Text style={styles.sectionDropdownText}>{selectedSection}</Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{foundUUIDs.length}</Text>
              <Text style={styles.statLabel}>Students Found</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalCount}</Text>
              <Text style={styles.statLabel}>Total in Class</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0}%
              </Text>
              <Text style={styles.statLabel}>Attendance</Text>
            </View>
          </View>

          {scanning && (
            <View style={styles.progressContainer}>
              <Animated.View
                style={[
                  styles.progressBar,
                  {
                    width: scanProgressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%']
                    })
                  }
                ]}
              />
            </View>
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[
                styles.scanButton,
                { backgroundColor: scanning ? '#FF5252' : '#2196F3' }
              ]}
              onPress={scanning ? stopScanning : scanForUUIDs}
              activeOpacity={0.8}
            >
              {scanning && <ActivityIndicator size="small" color="white" style={{ marginRight: 8 }} />}
              <Text style={styles.scanButtonText}>
                {scanning ? 'Stop Scanning' : '🔍 Start Scan (60s)'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.exportButton, foundUUIDs.length === 0 && styles.exportButtonDisabled]}
              onPress={exportAttendance}
              activeOpacity={foundUUIDs.length === 0 ? 1 : 0.8}
              disabled={foundUUIDs.length === 0}
            >
              <Text style={[styles.exportButtonText, foundUUIDs.length === 0 && styles.exportButtonTextDisabled]}>
                📋 Export
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.attendanceCard}>
          <View style={styles.listHeader}>
            <Text style={styles.cardTitle}>Student List - {selectedSection}</Text>
            <Text style={styles.attendanceSummary}>
              {presentCount} present • {totalCount - presentCount} absent
            </Text>
          </View>
          
          <ScrollView style={styles.studentList} showsVerticalScrollIndicator={false}>
            {studentsWithAttendance.map((student, index) => (
              <View
                key={`${student.regNo}-${index}`}
                style={[
                  styles.studentItem,
                  { opacity: student.isPresent ? 1 : 0.4 }
                ]}
              >
                <View style={styles.studentInfo}>
                  <Text style={styles.studentRegNo}>{student.regNo}</Text>
                  <Text style={styles.studentRegNo}>{student.name}</Text>
                  <Text style={styles.studentDetails}>
                    {student.isPresent 
                      ? `Time: ${student.timestamp} • Signal: ${student.rssi}`
                      : 'Not Present'
                    }
                  </Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  student.isPresent ? styles.presentBadge : styles.absentBadge
                ]}>
                  <Text style={styles.statusText}>
                    {student.isPresent ? '✅ Present' : '❌ Absent'}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* Section Selection Modal */}
      <Modal
        visible={showSectionModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSectionModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sectionModal}>
            <Text style={styles.modalTitle}>Select Class Section</Text>
            <ScrollView style={styles.sectionList}>
              {sections.map((section) => (
                <TouchableOpacity
                  key={section}
                  style={[
                    styles.sectionOption,
                    selectedSection === section && styles.selectedSectionOption
                  ]}
                  onPress={() => {
                    setSelectedSection(section);
                    setShowSectionModal(false);
                  }}
                >
                  <Text style={styles.sectionOptionText}>{section}</Text>
                  <Text style={styles.sectionCount}>
                    {getStudentsBySection(section).length} students
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={styles.closeModalButton}
              onPress={() => setShowSectionModal(false)}
            >
              <Text style={styles.closeModalText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Attendance Report Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📊 Attendance Report - {selectedSection}</Text>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <Text style={styles.reportDate}>
              Date: {new Date().toDateString()}
            </Text>
            <Text style={styles.reportTime}>
              Generated at: {formatTime(new Date())}
            </Text>
            <Text style={styles.reportSummary}>
              Total Students: {totalCount} | Present: {presentCount} | Absent: {totalCount - presentCount}
            </Text>
            
            {attendanceList.map((student, index) => (
              <View key={index} style={styles.reportItem}>
                <Text style={styles.reportRegNo}>{student.regNo}</Text>
                <Text style={styles.reportStatus}>{student.status}</Text>
                <Text style={styles.reportTime}>{student.timestamp}</Text>
              </View>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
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
  controlsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  sectionDropdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
    marginRight: 8,
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#2196F3',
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
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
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
  exportButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  exportButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  exportButtonTextDisabled: {
    color: '#9E9E9E',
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
  listHeader: {
    marginBottom: 16,
  },
  attendanceSummary: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  studentList: {
    flex: 1,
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
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  presentBadge: {
    backgroundColor: '#4CAF50',
  },
  absentBadge: {
    backgroundColor: '#F44336',
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Section Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionModal: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: '80%',
    maxHeight: '70%',
  },
  sectionList: {
    maxHeight: 300,
  },
  sectionOption: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  selectedSectionOption: {
    backgroundColor: '#E3F2FD',
  },
  sectionOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  sectionCount: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  closeModalButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  closeModalText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Existing modal styles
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
    marginBottom: 8,
  },
  reportSummary: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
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
});

export default TeacherScreen;