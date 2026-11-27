interface Book {
  id: number;
  title: string;
  author: string;
  isIssued: boolean;
}

class Library {
  private books: Book[] = [];

  addBook(id: number, title: string, author: string): void {
    this.books.push({ id, title, author, isIssued: false });
  }

  issueBook(id: number): string {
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

  returnBook(id: number): string {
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

  listBooks(): void {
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
