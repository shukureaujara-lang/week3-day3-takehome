
type Student = {
  name: string;
  className: string;
  score: number;
};

// Create five students
const students: Student[] = [
  { name: "Ahmad", className: "A", score: 70 },
  { name: "Aisha", className: "A", score: 80 },
  { name: "Musa", className: "B", score: 65 },
  { name: "Fatima", className: "A", score: 90 },
  { name: "Ibrahim", className: "B", score: 75 }
];

// Add a new student
function addStudent(
  list: Student[],
  student: Student
): Student[] {
  list.push(student);
  return list;
}

// Find a student by name
function findByName(
  list: Student[],
  name: string
): Student | undefined {
  return list.find(
    student => student.name.toLowerCase() === name.toLowerCase()
  );
}

// Calculate class average
function classAverage(list: Student[]): number {
  if (list.length === 0) {
    return 0;
  }

  const total = list.reduce(
    (sum, student) => sum + student.score,
    0
  );

  return total / list.length;
}

// Find the student with the highest score
function topStudent(list: Student[]): Student | undefined {
  if (list.length === 0) {
    return undefined;
  }

  return list.reduce((top, current) =>
    current.score > top.score ? current : top
  );
}

// Add the sixth student
addStudent(students, {
  name: "Zainab",
  className: "A",
  score: 85
});

// Display number of students
console.log("Total Students:", students.length);

// Display all students
console.log("\nAll Students:");
console.log(students);

// Search for a student
console.log("\nFind Student:");
console.log(findByName(students, "Aisha"));

// Display average score
console.log("\nClass Average:");
console.log(classAverage(students));

// Display top student
console.log("\nTop Student:");
console.log(topStudent(students));

// Convert students list to JSON
const jsonText: string = JSON.stringify(students, null, 2);

console.log("\nStudents JSON:");
console.log(jsonText);

// Convert JSON back to an array
const parsedStudents: Student[] = JSON.parse(jsonText) as Student[];

console.log("\nFirst Student Name:");
console.log(parsedStudents[0]?.name);
