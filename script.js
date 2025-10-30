const library = [];
const libraryElement = document.querySelector("#library");
const addBookDialog = document.querySelector("#add-book-dialog");

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.getInfo = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, read=${read}.`;
}

Book.prototype.getElement = function () {
    const bookElement = document.createElement("div");
    bookElement.classList.add("book");
    bookElement.dataset.id = this.id;

    const titleElement = document.createElement("cite");
    titleElement.textContent = this.title;

    const authorElement = document.createElement("address");
    const authorLink = document.createElement("a");
    authorLink.rel = "author";
    authorLink.href = `/author/${this.author.replace(" ", "-").toLowerCase()}`;
    authorLink.textContent = this.author;

    authorElement.appendChild(authorLink);

    const pagesElement = document.createElement("span");
    pagesElement.textContent = this.pages;

    const removeButton = document.createElement("button");
    removeButton.classList.add("material-symbols-outlined");
    removeButton.textContent = "delete";
    removeButton.addEventListener("click", e => {
        const bookIndex = library.findIndex(book => book.id == this.id);
        library.splice(bookIndex, 1);

        bookElement.remove();
    });

    const readCheckbox = document.createElement("input");
    readCheckbox.type = "checkbox";
    readCheckbox.ariaLabel = "Have read this book"
    readCheckbox.checked = this.read;
    readCheckbox.addEventListener("click", e => {
        this.toggleRead();
    });


    bookElement.appendChild(titleElement);
    bookElement.appendChild(authorElement);
    bookElement.appendChild(pagesElement);
    bookElement.appendChild(readCheckbox);
    bookElement.appendChild(removeButton);

    return bookElement;
}

Book.prototype.toggleRead = function(value) {
    this.read = value || !this.read;
}

function addBookToLibrary(book) {
    library.push(book);
    libraryElement.appendChild(book.getElement());
    console.log(`Pushed ${book.title} to library, total ${library.length} books.`);
}

addBookDialog.addEventListener("submit", e => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const formEntries = Object.fromEntries(formData.entries());

    console.log(formEntries);

    const book = new Book(
        formEntries.title, formEntries.author, formEntries.pages, !!formEntries.read
    )

    addBookToLibrary(book);
})