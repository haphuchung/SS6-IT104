// Abstract class mô tả công việc chung
abstract class Job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }

    // Method thông thường: Có sẵn code để in loại công việc
    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    // Abstract method: Bắt buộc lớp con phải tự viết logic tính lương
    abstract calculateSalary(): number;
}

// Lớp con Part-time: Tự định nghĩa cách tính lương
class ParttimeJob extends Job {
    private workingHour: number;

    constructor(workingHour: number) {
        super("Part-time");
        this.workingHour = workingHour;
    }

    calculateSalary(): number {
        return 30000 * this.workingHour; // 30k/giờ
    }
}

// Lớp con Full-time: Tự định nghĩa cách tính lương
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }

    calculateSalary(): number {
        return 10000000; // Lương cố định
    }
}

// --- Chạy thử ---
const jobs: Job[] = [new ParttimeJob(80), new FulltimeJob()];

for (const job of jobs) {
    job.printType(); // Dùng method thông thường
    console.log(`Lương: ${job.calculateSalary().toLocaleString()} VNĐ`); // Abstract method (triển khai ở lớp con)
}
