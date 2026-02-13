import { useState, useCallback } from "react";
import Header from "./Components/Header";
import IndexPage from "./Components/indexPage";
import Dashboard from "./Components/Dashboard";
import Toast from "./Components/Toast";
import booksData from "./Components/data";
import './App.css';

const BOOK_KEY = "lms_books";
const USER_KEY = "lms_user";
const ISSUED_BOOKS_KEY = "lms_issued_books";

const USERS = [
  { id: 1, username: "admin", password: "admin123", name: "Admin User", role: "ADMIN" },
  { id: 2, username: "user", password: "user123", name: "John Doe", role: "USER" }
];

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  });

  const [books, setBooks] = useState(() => {
    try {
      const storedBooks = JSON.parse(localStorage.getItem(BOOK_KEY));
      return storedBooks || booksData;
    } catch {
      return booksData;
    }
  });

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const login = useCallback((username, password) => {
    const found = USERS.find(
      u => u.username === username && u.password === password
    );
    if (!found) return false;

    localStorage.setItem(USER_KEY, JSON.stringify(found));
    setUser(found);
    showToast(`Welcome, ${found.name}!`, "success");
    return true;
  }, [showToast]);

  const logout = useCallback(() => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
    showToast("Logged out successfully", "success");
  }, [showToast]);

  const issueBook = useCallback((id) => {
    const book = books.find(b => b.id === id);
    if (!book || book.stock <= 0) {
      showToast("Book not available", "error");
      return;
    }

    const updated = books.map(b =>
      b.id === id && b.stock > 0
        ? {
            ...b,
            stock: b.stock - 1,
            availability: b.stock - 1 > 0
          }
        : b
    );

    setBooks(updated);
    localStorage.setItem(BOOK_KEY, JSON.stringify(updated));
    showToast(`"${book.title}" issued successfully!`, "success");
  }, [books, showToast]);

  const returnBook = useCallback((id) => {
    const book = books.find(b => b.id === id);
    if (!book) {
      showToast("Book not found", "error");
      return;
    }

    const updated = books.map(b =>
      b.id === id
        ? {
            ...b,
            stock: b.stock + 1,
            availability: true
          }
        : b
    );

    setBooks(updated);
    localStorage.setItem(BOOK_KEY, JSON.stringify(updated));
    showToast(`"${book.title}" returned successfully!`, "success");
  }, [books, showToast]);

  return (
    <div className="app">
      {toast && <Toast message={toast.message} type={toast.type} />}
      {user && <Header user={user} logout={logout} />}

      {!user ? (
        <IndexPage login={login} />
      ) : (
        <Dashboard
          user={user}
          books={books}
          issueBook={issueBook}
          returnBook={returnBook}
        />
      )}
    </div>
  );
}

export default App;
