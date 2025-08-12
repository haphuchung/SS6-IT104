// Abstract class Shape
class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
// Lớp Rectangle kế thừa từ Shape
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name); // Gọi constructor của lớp cha
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`Width: ${this.width}, Height: ${this.height}`);
    }
}
// --- Chạy thử ---
const rect = new Rectangle("My Rectangle", 10, 5);
console.log("Name:", rect.getName());
rect.getSize();
