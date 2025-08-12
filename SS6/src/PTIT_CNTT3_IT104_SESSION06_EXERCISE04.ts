// Định nghĩa interface Geometry
interface Geometry {
    calculateArea(): number;       // Tính diện tích
    calculatePerimeter(): number;  // Tính chu vi
}

// Lớp Circle implements Geometry
class Circle implements Geometry {
    private radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }

    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

// Lớp Rectangle implements Geometry
class Rectangle implements Geometry {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

// --- Chạy thử ---
const circle = new Circle(5);         // Bán kính = 5
const rectangle = new Rectangle(4, 6); // Rộng = 4, Cao = 6

console.log("=== Circle ===");
console.log("Diện tích:", circle.calculateArea().toFixed(2));
console.log("Chu vi:", circle.calculatePerimeter().toFixed(2));

console.log("\n=== Rectangle ===");
console.log("Diện tích:", rectangle.calculateArea());
console.log("Chu vi:", rectangle.calculatePerimeter());
