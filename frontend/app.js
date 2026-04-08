const bookElem = document.getElementById('books-container');
const fetchBooks = async () => {
    try {
        const res = await fetch("http://localhost:5000/api/all-books");
        const data = await res.json();
        const books = data.books;

        bookElem.innerHTML = "";

        books.forEach(book => {
            const div = document.createElement('div');
            div.classList.add('book');

            const randomImage = `https://picsum.photos/300/200?random=${book._id}`;

            div.innerHTML = `
                <img src="${randomImage}" alt="Book Image">
                <h3>${book.title}</h3>
                <p>${book.author}</p>

                <div class="btns">
                    <a href="book.html?id=${book._id}">
                        <button class="view-btn">View</button>
                    </a>
                </div>
            `;

            bookElem.appendChild(div);
        });

    } catch (error) {
        console.error("Error fetching books:", error);
    }
};


fetchBooks();