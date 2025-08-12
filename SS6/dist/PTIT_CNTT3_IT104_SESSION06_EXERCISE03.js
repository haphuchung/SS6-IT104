// Abstract class mô tả công việc chung
class Job {
    constructor(type) {
        this.type = type;
    }
    // Method thông thường: Có sẵn code để in loại công việc
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
// Lớp con Part-time: Tự định nghĩa cách tính lương
class ParttimeJob extends Job {
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour; // 30k/giờ
    }
}
// Lớp con Full-time: Tự định nghĩa cách tính lương
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }
    calculateSalary() {
        return 10000000; // Lương cố định
    }
}
// --- Chạy thử ---
const jobs = [new ParttimeJob(80), new FulltimeJob()];
for (const job of jobs) {
    job.printType(); // Dùng method thông thường
    console.log(`Lương: ${job.calculateSalary().toLocaleString()} VNĐ`); // Abstract method (triển khai ở lớp con)
}
