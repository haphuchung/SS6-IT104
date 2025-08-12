// Lớp Student
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
// Mảng chứa tất cả học sinh (chưa xếp lớp)
let allStudents = [];
// Lớp Classroom
class Classroom {
    constructor() {
        this.students = [];
    }
    // Hiển thị danh sách học sinh trong lớp
    showStudents() {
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
    addStudent(student) {
        this.students.push(student);
    }
    // Lọc học sinh trong lớp theo ID
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    // Thêm học sinh từ mảng allStudents vào lớp và xóa khỏi allStudents
    addStudentInClass(studentId) {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId}`);
        }
    }
    // Xóa học sinh khỏi lớp và thêm lại vào allStudents
    removeStudent(studentId) {
        const index = this.students.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            allStudents.push(this.students[index]);
            this.students.splice(index, 1);
            console.log(`Đã xóa học sinh ID ${studentId} khỏi lớp.`);
        }
        else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId} trong lớp.`);
        }
    }
    // Chỉnh sửa thông tin học sinh trong lớp
    editStudent(studentId, newName) {
        const student = this.filterStudent(studentId);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên học sinh ID ${studentId} thành "${newName}".`);
        }
        else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId} để chỉnh sửa.`);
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
// --- Tạo lớp học ---
const classA = new Classroom();
// Thêm 3 học sinh vào Class A
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
console.log("=== Class A ban đầu ===");
classA.showStudents();
// Xóa học sinh ID 2 và thêm lại vào allStudents
classA.removeStudent(2);
console.log("\n=== Class A sau khi xóa ===");
classA.showStudents();
console.log("\n=== All Students sau khi xóa từ Class A ===");
console.log(allStudents.map(s => `${s.getId()} - ${s.getName()}`));
// Chỉnh sửa tên học sinh ID 3
classA.editStudent(3, "Châu Anh");
console.log("\n=== Class A sau khi chỉnh sửa ===");
classA.showStudents();
