import { useState } from "react";
import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {

    if(search === "") return;

    try {

      setLoading(true);
      setError("");

      const response = await fetch(
        `https://openlibrary.org/search.json?q=${search}`
      );

      const data = await response.json();

      setBooks(data.docs);

      setLoading(false);

    } catch (err) {

      setError("Failed to fetch books");
      setLoading(false);
    }
  };

  return (

    <div className="app">

      <div className="container">

        <h1 className="title">
          📘 EbookStore
        </h1>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button onClick={searchBooks}>
            Search
          </button>

        </div>

        {loading && (
          <h2 className="message">
            Loading Books...
          </h2>
        )}

        {error && (
          <h2 className="error">
            {error}
          </h2>
        )}

        <div className="book-grid">

          {books.map((book, index) => (

            <div className="card" key={index}>

              <img
                src={
                  book.cover_i
                  ?
                  `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  :
                  "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={book.title}
              />

              <h2>
                {book.title}
              </h2>

              <p>
                {book.author_name
                  ?
                  book.author_name[0]
                  :
                  "Unknown Author"}
              </p>

              <span>
                📖 First Publish:
                {" "}
                {book.first_publish_year || "N/A"}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;