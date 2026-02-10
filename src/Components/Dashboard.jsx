import data from './data';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [books, setBooks] = useState(() => {
    const storedBooks = localStorage.getItem('books');
    return storedBooks ? JSON.parse(storedBooks) : data;
  });

  function changeAvailability(id) {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === id
          ? { ...book, availability: !book.availability }
          : book
      )
    );
  }

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  return (
    <div className="dashboard">
      {books.map(book => (
        <div key={book.id} className="bookElement">
          <img
            src={book.image}
            alt={book.title}
            className="bookImage"
          />

          <div className="bookInfo">
            <h2>{book.title}</h2>
            <p className="author">{book.author}</p>
          </div>

          <button
            onClick={() => changeAvailability(book.id)}
            className={book.availability ? 'available' : 'borrowed'}
          >
            {book.availability ? 'Available' : 'Borrowed'}
          </button>
        </div>
      ))}
    </div>
  );
}
