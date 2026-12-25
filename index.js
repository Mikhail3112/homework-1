let books = ['Мастер и Маргарита', 'Гарри Поттер', 'Над пропастью во ржи', 'Влестелин колец', 'Дюна', 'Отцы и дети'];

const bookList = document.getElementById("bookList");

function showBooks() {
    bookList.innerHTML = "";

    books.forEach(function(book) {
        const li = document.createElement("li");
        li.textContent = book;
        bookList.appendChild(li);
    });
}

document.getElementById("addBook").addEventListener("click", function() {

    let newBook = prompt("Введите название книги:");

    if (newBook === null || newBook.trim() === "") {
        alert("Название книги не введено!");
    } else {
        books.push(newBook.trim());
        showBooks();
    }

});

document.getElementById("searchBook").addEventListener("click", function() {

    let search = prompt("Введите название книги для поиска:");

    if (search === null || search.trim() === "") {
        return;
    }

    let found = false;

    const items = bookList.querySelectorAll("li");

    items.forEach(function(item) {
        item.classList.remove("highlight");

        if (item.textContent.toLowerCase() === search.trim().toLowerCase()) {
            item.classList.add("highlight");
            found = true;
        }
    });

    if (!found) {
        alert("Книга не найдена");
    }

});

showBooks();