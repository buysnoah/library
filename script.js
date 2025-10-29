const library = [];
const libraryElement = document.querySelector("#library");

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.getInfo = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages, read=${read}.`;
    }
    this.getElement = function () {
        const bookElement = document.createElement("div");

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

        bookElement.appendChild(titleElement);
        bookElement.appendChild(authorElement);
        bookElement.appendChild(pagesElement);

        return bookElement;
    }
}

function addBookToLibrary(book) {
    library.push(book);
    libraryElement.appendChild(book.getElement());
    console.log(`Pushed ${book.title} to library, total ${library.length} books.`);
}

const myBookCollection = [
  new Book("The Martian Chronicles", "Ray Bradbury", 289, true),
  new Book("Where the Crawdads Sing", "Delia Owens", 384, false),
  new Book("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", 512, true),
  new Book("The Girl with the Dragon Tattoo", "Stieg Larsson", 590, true),
  new Book("Project Hail Mary", "Andy Weir", 476, false),
  new Book("Pride and Prejudice", "Jane Austen", 279, true),
  new Book("Educated: A Memoir", "Tara Westover", 352, false),
  new Book("The Secret History", "Donna Tartt", 559, false),
  new Book("Lord of the Flies", "William Golding", 224, true),
  new Book("The Name of the Wind", "Patrick Rothfuss", 662, false)
];

document.querySelector("button").addEventListener("click", e=> {
    addBookToLibrary(myBookCollection[library.length % myBookCollection.length]);
})