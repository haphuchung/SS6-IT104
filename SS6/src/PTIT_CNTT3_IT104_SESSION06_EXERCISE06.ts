// Lớp Student
class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}

// Mảng chứa tất cả học sinh (chưa xếp lớp)
let allStudents: Student[] = [];

// Lớp Classroom
class Classroom {
    private students: Student[] = [];

    // Hiển thị danh sách học sinh trong lớp
    showStudents(): void {
        console.log("Danh sách học sinh trong lớp:");
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong lớp.");
            return;
        }
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }

    // Thêm học sinh trực tiếp vào lớp
    addStudent(student: Student): void {
        this.students.push(student);
    }

    // Lọc học sinh trong lớp theo ID
    filterStudent(id: number): Student | undefined {
        return this.students.find(s => s.getId() === id);
    }

    // Thêm học sinh từ mảng allStudents vào lớp và xóa khỏi allStudents
    addStudentInClass(studentId: number): void {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1); // Xóa khỏi mảng allStudents
        } else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId}`);
        }
    }
}

// --- Tạo 6 học sinh ---
allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Châu"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));

// --- Tạo 2 lớp học ---
const classA = new Classroom();
const classB = new Classroom();

// Thêm 3 học sinh vào Class A
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);

// Thêm 3 học sinh vào Class B
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);

// --- Hiển thị danh sách ---
console.log("=== Class A ===");
classA.showStudents();

console.log("\n=== Class B ===");
classB.showStudents();

console.log("\n=== All Students (chưa xếp lớp) ===");
console.log(allStudents);
