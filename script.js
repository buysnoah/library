const library = [];
const libraryElement = document.querySelector("#library");

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.getInfo = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, read=${read}.`;
    }
}

function addBookToLibrary(book) {
    library.push(book);
    console.log(`Pushed ${book.title} to library, total ${library.length} books.`);
}