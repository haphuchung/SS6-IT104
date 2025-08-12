// Lớp Vehicle implements changeSpeed
class Vehicle {
    constructor(initialSpeed = 0) {
        this.speed = initialSpeed;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Tăng tốc thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount) {
        if (this.speed - amount < 0) {
            this.speed = 0;
        }
        else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Phương tiện đã dừng. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
// --- Chạy thử ---
const myCar = new Vehicle();
myCar.speedUp(50);
myCar.slowDown(20);
myCar.stop();
