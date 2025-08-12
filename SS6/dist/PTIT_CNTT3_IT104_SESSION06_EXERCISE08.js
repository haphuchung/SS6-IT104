// Lớp Book
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
// Lớp Member
class Member {
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendedBooks = [];
    }
}
// Lớp LendedBook
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
// Lớp Library
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("📚 Danh sách sách trong thư viện:");
        for (let b of this.books) {
            console.log(`ID: ${b.id}, Title: ${b.title}, Author: ${b.author}, Stock: ${b.stock}, Status: ${b.status}`);
        }
    }
}
// ----- Sử dụng -----
const library = new Library();
// Thêm sách
library.addBook(new Book(1, "Clean Code", "Robert C. Martin", 5, "Available"));
library.addBook(new Book(2, "The Pragmatic Programmer", "Andrew Hunt", 3, "Available"));
library.addBook(new Book(3, "Design Patterns", "Erich Gamma", 2, "Borrowed"));
// Hiển thị sách
library.showBooks();
