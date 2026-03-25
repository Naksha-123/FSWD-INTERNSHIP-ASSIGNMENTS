
// ============================================
// STUDENT MARKS MANAGEMENT SYSTEM
// Using Arrays & Objects
// ============================================

const StudentMarksSystem = {
    // Data storage
    students: [],
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
    
    // ========================================
    // 1. STUDENT OBJECT CREATOR
    // ========================================
    createStudent(id, name, marks = {}) {
        return {
            id: id,
            name: name,
            marks: marks,
            totalMarks: 0,
            average: 0,
            grade: '',
            
            // Method to calculate total
            calculateTotal() {
                this.totalMarks = Object.values(this.marks).reduce((sum, mark) => sum + mark, 0);
                return this.totalMarks;
            },
            
            // Method to calculate average
            calculateAverage() {
                const subjectCount = Object.keys(this.marks).length;
                this.average = subjectCount > 0 ? this.totalMarks / subjectCount : 0;
                return this.average;
            },
            
            // Method to determine grade
            calculateGrade() {
                if (this.average >= 90) this.grade = 'A+';
                else if (this.average >= 80) this.grade = 'A';
                else if (this.average >= 70) this.grade = 'B';
                else if (this.average >= 60) this.grade = 'C';
                else if (this.average >= 50) this.grade = 'D';
                else this.grade = 'F';
                return this.grade;
            },
            
            // Method to display student info
            displayInfo() {
                console.log(`\n📚 Student: ${this.name} (ID: ${this.id})`);
                console.log('┌───────── Marks ─────────┐');
                for (let [subject, mark] of Object.entries(this.marks)) {
                    console.log(`│ ${subject.padEnd(15)}: ${mark.toString().padStart(3)} │`);
                }
                console.log('├──────────────────────────┤');
                console.log(`│ Total${' '.repeat(11)}: ${this.totalMarks.toString().padStart(3)} │`);
                console.log(`│ Average${' '.repeat(9)}: ${this.average.toFixed(2).padStart(3)} │`);
                console.log(`│ Grade${' '.repeat(11)}: ${this.grade.padStart(3)} │`);
                console.log('└──────────────────────────┘');
            }
        };
    },

    // ========================================
    // 2. INITIALIZE WITH SAMPLE DATA
    // ========================================
    initializeSampleData() {
        this.students = [
            this.createStudent(101, 'Alice Johnson', {
                'Mathematics': 95,
                'Physics': 88,
                'Chemistry': 92,
                'Biology': 85,
                'Computer Science': 98
            }),
            this.createStudent(102, 'Bob Smith', {
                'Mathematics': 78,
                'Physics': 82,
                'Chemistry': 75,
                'Biology': 80,
                'Computer Science': 85
            }),
            this.createStudent(103, 'Charlie Brown', {
                'Mathematics': 65,
                'Physics': 70,
                'Chemistry': 68,
                'Biology': 72,
                'Computer Science': 60
            }),
            this.createStudent(104, 'Diana Prince', {
                'Mathematics': 88,
                'Physics': 92,
                'Chemistry': 95,
                'Biology': 89,
                'Computer Science': 94
            }),
            this.createStudent(105, 'Ethan Hunt', {
                'Mathematics': 72,
                'Physics': 68,
                'Chemistry': 70,
                'Biology': 75,
                'Computer Science': 82
            })
        ];
        
        // Calculate totals, averages, and grades for all students
        this.students.forEach(student => {
            student.calculateTotal();
            student.calculateAverage();
            student.calculateGrade();
        });
        
        console.log('✅ Sample data initialized with 5 students');
    },

    // ========================================
    // 3. ADD NEW STUDENT
    // ========================================
    addStudent() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     ADD NEW STUDENT            ║");
        console.log("╚════════════════════════════════╝");
        
        const id = parseInt(prompt("Enter student ID:"));
        const name = prompt("Enter student name:");
        
        // Check if ID already exists
        if (this.students.some(s => s.id === id)) {
            console.log("❌ Student ID already exists!");
            return;
        }
        
        const marks = {};
        console.log("\n📝 Enter marks for each subject (0-100):");
        
        this.subjects.forEach(subject => {
            let mark;
            do {
                mark = parseFloat(prompt(`${subject}:`));
                if (isNaN(mark) || mark < 0 || mark > 100) {
                    console.log("❌ Please enter a valid mark between 0 and 100");
                }
            } while (isNaN(mark) || mark < 0 || mark > 100);
            
            marks[subject] = mark;
        });
        
        const newStudent = this.createStudent(id, name, marks);
        newStudent.calculateTotal();
        newStudent.calculateAverage();
        newStudent.calculateGrade();
        
        this.students.push(newStudent);
        console.log("\n✅ Student added successfully!");
        newStudent.displayInfo();
    },

    // ========================================
    // 4. DISPLAY ALL STUDENTS
    // ========================================
    displayAllStudents() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     ALL STUDENTS REPORT        ║");
        console.log("╚════════════════════════════════╝");
        
        if (this.students.length === 0) {
            console.log("\n📭 No students found.");
            return;
        }
        
        // Sort students by name
        const sortedStudents = [...this.students].sort((a, b) => a.name.localeCompare(b.name));
        
        sortedStudents.forEach(student => {
            student.displayInfo();
        });
        
        console.log(`\n📊 Total Students: ${this.students.length}`);
    },

    // ========================================
    // 5. CALCULATE CLASS AVERAGES
    // ========================================
    calculateClassAverages() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     CLASS AVERAGES REPORT      ║");
        console.log("╚════════════════════════════════╝");
        
        if (this.students.length === 0) {
            console.log("\n📭 No students found.");
            return;
        }
        
        // Subject-wise averages
        const subjectAverages = {};
        this.subjects.forEach(subject => {
            const total = this.students.reduce((sum, student) => 
                sum + (student.marks[subject] || 0), 0);
            subjectAverages[subject] = total / this.students.length;
        });
        
        // Class average
        const classAverage = this.students.reduce((sum, student) => 
            sum + student.average, 0) / this.students.length;
        
        // Highest and lowest performers
        const sortedByAvg = [...this.students].sort((a, b) => b.average - a.average);
        const highest = sortedByAvg[0];
        const lowest = sortedByAvg[this.students.length - 1];
        
        console.log("\n📊 SUBJECT-WISE AVERAGES:");
        console.log('┌──────────────────────────┐');
        for (let [subject, avg] of Object.entries(subjectAverages)) {
            console.log(`│ ${subject.padEnd(15)}: ${avg.toFixed(2).padStart(6)} │`);
        }
        console.log('├──────────────────────────┤');
        console.log(`│ ${'Class Average'.padEnd(15)}: ${classAverage.toFixed(2).padStart(6)} │`);
        console.log('└──────────────────────────┘');
        
        console.log("\n🏆 TOP PERFORMER:");
        console.log(`   ${highest.name} - Average: ${highest.average.toFixed(2)} (Grade: ${highest.grade})`);
        
        console.log("\n📉 NEEDS IMPROVEMENT:");
        console.log(`   ${lowest.name} - Average: ${lowest.average.toFixed(2)} (Grade: ${lowest.grade})`);
    },

    // ========================================
    // 6. GRADE DISTRIBUTION
    // ========================================
    showGradeDistribution() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     GRADE DISTRIBUTION         ║");
        console.log("╚════════════════════════════════╝");
        
        const distribution = {
            'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0
        };
        
        this.students.forEach(student => {
            distribution[student.grade]++;
        });
        
        console.log('\n📊 Grade Distribution:');
        console.log('┌─────────┬─────────┬─────────────────┐');
        console.log('│ Grade   │ Count   │ Bar Chart       │');
        console.log('├─────────┼─────────┼─────────────────┤');
        
        for (let [grade, count] of Object.entries(distribution)) {
            const percentage = (count / this.students.length * 100) || 0;
            const bar = '█'.repeat(Math.round(percentage / 5));
            console.log(`│ ${grade.padEnd(5)} │ ${count.toString().padEnd(5)} │ ${bar.padEnd(15)} │`);
        }
        console.log('└─────────┴─────────┴─────────────────┘');
    },

    // ========================================
    // 7. SEARCH STUDENT
    // ========================================
    searchStudent() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     SEARCH STUDENT             ║");
        console.log("╚════════════════════════════════╝");
        
        const searchType = prompt("Search by (1) ID or (2) Name:");
        
        if (searchType === '1') {
            const id = parseInt(prompt("Enter student ID:"));
            const student = this.students.find(s => s.id === id);
            
            if (student) {
                student.displayInfo();
            } else {
                console.log(`\n❌ No student found with ID: ${id}`);
            }
        } 
        else if (searchType === '2') {
            const name = prompt("Enter student name (or part of name):").toLowerCase();
            const matches = this.students.filter(s => 
                s.name.toLowerCase().includes(name));
            
            if (matches.length > 0) {
                console.log(`\n📋 Found ${matches.length} student(s):`);
                matches.forEach(student => {
                    console.log(`   • ${student.name} (ID: ${student.id}) - Grade: ${student.grade}`);
                });
            } else {
                console.log(`\n❌ No students found with name containing: ${name}`);
            }
        }
    },

    // ========================================
    // 8. UPDATE STUDENT MARKS
    // ========================================
    updateStudentMarks() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     UPDATE STUDENT MARKS       ║");
        console.log("╚════════════════════════════════╝");
        
        const id = parseInt(prompt("Enter student ID to update:"));
        const student = this.students.find(s => s.id === id);
        
        if (!student) {
            console.log(`\n❌ No student found with ID: ${id}`);
            return;
        }
        
        console.log(`\n📝 Updating marks for: ${student.name}`);
        student.displayInfo();
        
        console.log("\nEnter new marks (or leave blank to keep current):");
        
        this.subjects.forEach(subject => {
            const currentMark = student.marks[subject] || 0;
            const newMark = prompt(`${subject} (current: ${currentMark}):`);
            
            if (newMark && !isNaN(parseFloat(newMark))) {
                const mark = parseFloat(newMark);
                if (mark >= 0 && mark <= 100) {
                    student.marks[subject] = mark;
                } else {
                    console.log("❌ Invalid mark. Keeping current value.");
                }
            }
        });
        
        // Recalculate
        student.calculateTotal();
        student.calculateAverage();
        student.calculateGrade();
        
        console.log("\n✅ Marks updated successfully!");
        student.displayInfo();
    },

    // ========================================
    // 9. TOP PERFORMERS LIST
    // ========================================
    showTopPerformers() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     TOP PERFORMERS             ║");
        console.log("╚════════════════════════════════╝");
        
        const sorted = [...this.students].sort((a, b) => b.average - a.average);
        
        console.log('\n🏆 HONOR ROLL:');
        console.log('┌─────┬──────────────────┬─────────┬───────┐');
        console.log('│ Rank│ Name             │ Average │ Grade │');
        console.log('├─────┼──────────────────┼─────────┼───────┤');
        
        sorted.slice(0, 5).forEach((student, index) => {
            const rank = (index + 1).toString();
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '  ';
            console.log(`│ ${rank.padEnd(2)}${medal}│ ${student.name.padEnd(16)} │ ${student.average.toFixed(2).padStart(5)} │ ${student.grade.padStart(3)} │`);
        });
        
        console.log('└─────┴──────────────────┴─────────┴───────┘');
    },

    // ========================================
    // 10. SUBJECT TOPPERS
    // ========================================
    showSubjectToppers() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     SUBJECT TOPPERS            ║");
        console.log("╚════════════════════════════════╝");
        
        console.log('\n📚 Subject-wise Toppers:');
        console.log('┌──────────────────┬──────────────────┬───────┐');
        console.log('│ Subject          │ Student         │ Marks │');
        console.log('├──────────────────┼──────────────────┼───────┤');
        
        this.subjects.forEach(subject => {
            let topStudent = null;
            let topMark = -1;
            
            this.students.forEach(student => {
                if (student.marks[subject] > topMark) {
                    topMark = student.marks[subject];
                    topStudent = student;
                }
            });
            
            if (topStudent) {
                console.log(`│ ${subject.padEnd(16)} │ ${topStudent.name.padEnd(16)} │ ${topMark.toString().padStart(3)} │`);
            }
        });
        
        console.log('└──────────────────┴──────────────────┴───────┘');
    },

    // ========================================
    // 11. DELETE STUDENT
    // ========================================
    deleteStudent() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     DELETE STUDENT             ║");
        console.log("╚════════════════════════════════╝");
        
        const id = parseInt(prompt("Enter student ID to delete:"));
        const index = this.students.findIndex(s => s.id === id);
        
        if (index === -1) {
            console.log(`\n❌ No student found with ID: ${id}`);
            return;
        }
        
        const student = this.students[index];
        console.log(`\n📋 Student to delete:`);
        console.log(`   Name: ${student.name}`);
        console.log(`   Average: ${student.average.toFixed(2)}`);
        
        const confirm = prompt("\nAre you sure? (yes/no):").toLowerCase();
        
        if (confirm === 'yes' || confirm === 'y') {
            this.students.splice(index, 1);
            console.log("✅ Student deleted successfully!");
        } else {
            console.log("❌ Deletion cancelled.");
        }
    },

    // ========================================
    // 12. STATISTICS DASHBOARD
    // ========================================
    showStatistics() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     STATISTICS DASHBOARD       ║");
        console.log("╚════════════════════════════════╝");
        
        if (this.students.length === 0) {
            console.log("\n📭 No data available.");
            return;
        }
        
        const averages = this.students.map(s => s.average);
        const max = Math.max(...averages);
        const min = Math.min(...averages);
        const mean = averages.reduce((a, b) => a + b, 0) / averages.length;
        
        // Calculate median
        const sorted = [...averages].sort((a, b) => a - b);
        const median = sorted.length % 2 === 0 
            ? (sorted[sorted.length/2 - 1] + sorted[sorted.length/2]) / 2
            : sorted[Math.floor(sorted.length/2)];
        
        // Calculate standard deviation
        const variance = averages.reduce((acc, val) => 
            acc + Math.pow(val - mean, 2), 0) / averages.length;
        const stdDev = Math.sqrt(variance);
        
        console.log('\n📊 CLASS PERFORMANCE METRICS:');
        console.log('┌──────────────────────────┐');
        console.log(`│ ${'Number of Students'.padEnd(20)}: ${this.students.length.toString().padStart(5)} │`);
        console.log(`│ ${'Highest Average'.padEnd(20)}: ${max.toFixed(2).padStart(5)} │`);
        console.log(`│ ${'Lowest Average'.padEnd(20)}: ${min.toFixed(2).padStart(5)} │`);
        console.log(`│ ${'Class Mean'.padEnd(20)}: ${mean.toFixed(2).padStart(5)} │`);
        console.log(`│ ${'Class Median'.padEnd(20)}: ${median.toFixed(2).padStart(5)} │`);
        console.log(`│ ${'Std Deviation'.padEnd(20)}: ${stdDev.toFixed(2).padStart(5)} │`);
        console.log('└──────────────────────────┘');
    },

    // ========================================
    // MAIN MENU
    // ========================================
    showMenu() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║  STUDENT MARKS MANAGEMENT     ║");
        console.log("║     (Arrays & Objects)         ║");
        console.log("╚════════════════════════════════╝");
        
        console.log("\n┌─────────────── MENU ───────────────┐");
        console.log("│  1. Initialize Sample Data         │");
        console.log("│  2. Add New Student                │");
        console.log("│  3. Display All Students           │");
        console.log("│  4. Calculate Class Averages       │");
        console.log("│  5. Show Grade Distribution        │");
        console.log("│  6. Search Student                 │");
        console.log("│  7. Update Student Marks           │");
        console.log("│  8. Show Top Performers            │");
        console.log("│  9. Show Subject Toppers           │");
        console.log("│ 10. Delete Student                 │");
        console.log("│ 11. Statistics Dashboard           │");
        console.log("│ 12. Export Data (Console)          │");
        console.log("│ 13. Exit                           │");
        console.log("└────────────────────────────────────┘");
    },

    // ========================================
    // EXPORT DATA
    // ========================================
    exportData() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     EXPORT STUDENT DATA        ║");
        console.log("╚════════════════════════════════╝");
        
        console.log("\n📋 Raw Student Data:");
        console.log(JSON.stringify(this.students.map(s => ({
            id: s.id,
            name: s.name,
            marks: s.marks,
            total: s.totalMarks,
            average: s.average,
            grade: s.grade
        })), null, 2));
        
        console.log("\n📊 Summary Report:");
        console.log(`Total Students: ${this.students.length}`);
        console.log(`Class Average: ${(this.students.reduce((sum, s) => sum + s.average, 0) / this.students.length || 0).toFixed(2)}`);
    },

    // ========================================
    // MAIN PROGRAM
    // ========================================
    start() {
        let running = true;
        
        while(running) {
            this.showMenu();
            
            const choice = prompt("\nSelect option (1-13):");
            
            switch(choice) {
                case '1':
                    this.initializeSampleData();
                    break;
                case '2':
                    this.addStudent();
                    break;
                case '3':
                    this.displayAllStudents();
                    break;
                case '4':
                    this.calculateClassAverages();
                    break;
                case '5':
                    this.showGradeDistribution();
                    break;
                case '6':
                    this.searchStudent();
                    break;
                case '7':
                    this.updateStudentMarks();
                    break;
                case '8':
                    this.showTopPerformers();
                    break;
                case '9':
                    this.showSubjectToppers();
                    break;
                case '10':
                    this.deleteStudent();
                    break;
                case '11':
                    this.showStatistics();
                    break;
                case '12':
                    this.exportData();
                    break;
                case '13':
                    console.log("\n👋 Thank you for using Student Marks System!");
                    running = false;
                    break;
                default:
                    console.log("\n❌ Invalid selection. Please try again.");
            }
            
            if (choice !== '13') {
                prompt("\nPress Enter to continue...");
            }
        }
    }
};

// ============================================
// AUTO-START
// ============================================
console.log("%c🎓 Student Marks System Loaded! 🎓", "color: blue; font-size: 16px; font-weight: bold");
console.log("Type: StudentMarksSystem.start() to begin");
console.log("Or try these examples:");

// Example 1: Create a single student
console.log("\n📝 Example 1: Create a student object");
const exampleStudent = StudentMarksSystem.createStudent(2024001, "John Doe", {
    'Mathematics': 85,
    'Physics': 78,
    'Chemistry': 92
});
exampleStudent.calculateTotal();
exampleStudent.calculateAverage();
exampleStudent.calculateGrade();
exampleStudent.displayInfo();

// Example 2: Working with arrays of marks
console.log("\n📝 Example 2: Array operations with marks");
const marksArray = [85, 90, 78, 92, 88];
console.log("Marks array:", marksArray);
console.log("Highest mark:", Math.max(...marksArray));
console.log("Lowest mark:", Math.min(...marksArray));
console.log("Average:", marksArray.reduce((a, b) => a + b, 0) / marksArray.length);

// Example 3: Object manipulation
console.log("\n📝 Example 3: Object methods");
const studentWithMethods = {
    name: "Jane Smith",
    marks: {Math: 95, Science: 87, English: 91},
    getTotal() {
        return Object.values(this.marks).reduce((sum, mark) => sum + mark, 0);
    },
    getAverage() {
        const marks = Object.values(this.marks);
        return this.getTotal() / marks.length;
    }
};
console.log(`${studentWithMethods.name}'s Total:`, studentWithMethods.getTotal());
console.log(`${studentWithMethods.name}'s Average:`, studentWithMethods.getAverage().toFixed(2));

// Auto-start after 2 seconds
setTimeout(() => {
    console.log("\n🚀 Starting Student Marks System in 2 seconds...");
    setTimeout(() => {
        StudentMarksSystem.start();
    }, 2000);
}, 1000);
