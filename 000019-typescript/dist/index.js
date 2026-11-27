"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Library {
    books = [];
    addBook(id, title, author) {
        this.books.push({ id, title, author, isIssued: false });
    }
    issueBook(id) {
        const book = this.books.find((item) => item.id === id);
        if (!book) {
            return "Book not found.";
        }
        if (book.isIssued) {
            return `"${book.title}" is already issued.`;
        }
        book.isIssued = true;
        return `"${book.title}" issued successfully.`;
    }
    returnBook(id) {
        const book = this.books.find((item) => item.id === id);
        if (!book) {
            return "Book not found.";
        }
        if (!book.isIssued) {
            return `"${book.title}" was not issued.`;
        }
        book.isIssued = false;
        return `"${book.title}" returned successfully.`;
    }
    listBooks() {
        if (this.books.length === 0) {
            console.log("No books in the library.");
            return;
        }
        console.log("Library Books:");
        this.books.forEach((book) => {
            const status = book.isIssued ? "Issued" : "Available";
            console.log(`${book.id}. ${book.title} by ${book.author} - ${status}`);
        });
    }
}
const library = new Library();
library.addBook(1, "The Great Gatsby", "F. Scott Fitzgerald");
library.addBook(2, "Clean Code", "Robert C. Martin");
library.listBooks();
console.log(library.issueBook(1));
library.listBooks();
console.log(library.returnBook(1));
//# sourceMappingURL=index.js.map