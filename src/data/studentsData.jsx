// src/data/studentsData.js

// Sample student data organized by class/section
export const studentsBySection = {
  "AIML-A": [
    { regNo: "23B91A6115", name: "Charan", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6153", name: "Pravallika", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6152", name: "Goli Vasu", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6146", name: "Meghana", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6170", name: "Siddhu", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6155", name: "Harshith Raju", year: "3rd", section: "AIML-A" },
    { regNo: "23B91A6149", name: "Surendra", year: "3rd", section: "AIML-A" },
  ],
  "CSE-B": [
    { regNo: "23B91A6301", name: "Frank Miller", year: "3rd", section: "CSE-B" },
    { regNo: "23B91A6302", name: "Grace Lee", year: "3rd", section: "CSE-B" },
    { regNo: "23B91A6303", name: "Henry Taylor", year: "3rd", section: "CSE-B" },
    { regNo: "23B91A6304", name: "Ivy Chen", year: "3rd", section: "CSE-B" },
    { regNo: "23B91A6305", name: "Jack Anderson", year: "3rd", section: "CSE-B" },
  ],
  "CSE-D": [
    { regNo: "23B91A05T8", name: "Koushik Thummu", year: "3rd", section: "CSE-D" },
    { regNo: "23B91A05T7", name: "Leo Martin", year: "3rd", section: "CSE-D" },
    { regNo: "23B91A05T6", name: "Mia Harris", year: "3rd", section: "CSE-D" },
    { regNo: "23B91A05T5", name: "Nathan Clark", year: "3rd", section: "CSE-D" },
    { regNo: "23B91A05T2", name: "Olivia Garcia", year: "3rd", section: "CSE-D" },
  ],
  "IT-A": [
    { regNo: "23B91A6601", name: "Peter Martinez", year: "3rd", section: "IT-A" },
    { regNo: "23B91A6602", name: "Quinn Robinson", year: "3rd", section: "IT-A" },
    { regNo: "23B91A6603", name: "Rachel Hall", year: "3rd", section: "IT-A" },
    { regNo: "23B91A6604", name: "Samuel Young", year: "3rd", section: "IT-A" },
    { regNo: "23B91A6605", name: "Tina King", year: "3rd", section: "IT-A" },
  ]
};

// Get all available sections
export const getAvailableSections = () => {
  return Object.keys(studentsBySection);
};

// Get students by section
export const getStudentsBySection = (section) => {
  return studentsBySection[section] || [];
};

// Get all students (flattened array)
export const getAllStudents = () => {
  return Object.values(studentsBySection).flat();
};

// Find student by registration number
export const findStudentByRegNo = (regNo) => {
  const allStudents = getAllStudents();
  return allStudents.find(student => student.regNo === regNo);
};