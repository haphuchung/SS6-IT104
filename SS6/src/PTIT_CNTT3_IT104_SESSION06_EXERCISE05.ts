// Định nghĩa interface changeSpeed
interface changeSpeed {
    speedUp(amount: number): void;  
    slowDown(amount: number): void; 
    stop(): void;                   
}

// Lớp Vehicle implements changeSpeed
class Vehicle implements changeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    slowDown(amount: number): void {
        if (this.speed - amount < 0) {
            this.speed = 0; 
        } else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Phương tiện đã dừng. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

// --- Chạy thử ---
const myCar = new Vehicle();

myCar.speedUp(50);  
myCar.slowDown(20);
myCar.stop();       
