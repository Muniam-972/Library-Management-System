import imageR from './atomichabits.jpg';
import { useState, useMemo } from "react";

const Dashboard = ({ user, books, issueBook, returnBook }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("title");

  const categories = useMemo(
    () => ["All", ...new Set(books.map(b => b.category))],
    [books]
  );

  const filteredBooks = useMemo(() => {
    let result = books;

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(
        b =>
          b.title.toLowerCase().includes(search) ||
          b.author.toLowerCase().includes(search)
      );
    }

    if (categoryFilter !== "All") {
      result = result.filter(b => b.category === categoryFilter);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "rating":
          return b.rating - a.rating;
        case "price":
          return a.price - b.price;
        case "stock":
          return b.stock - a.stock;
        default:
          return 0;
      }
    });

    return result;
  }, [books, searchTerm, categoryFilter, sortBy]);

  const stats = useMemo(
    () => ({
      total: books.length,
      available: books.reduce((sum, b) => sum + (b.availability ? 1 : 0), 0),
      issued: books.reduce((sum, b) => sum + (b.stock > 0 ? 0 : 1), 0),
      totalStock: books.reduce((sum, b) => sum + b.stock, 0)
    }),
    [books]
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          Dashboard
          <span className="role-badge">{user.role}</span>
        </h1>
        <p className="welcome-text">Welcome back, {user.name}! 👋</p>
      </div>

    
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <p className="stat-label">Total Books</p>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <p className="stat-label">Available</p>
            <p className="stat-value">{stats.available}</p>
          </div>
        </div>
        {user.role === "ADMIN" && (
          <>
            <div className="stat-card">
              <div className="stat-icon">📖</div>
              <div className="stat-content">
                <p className="stat-label">Total Stock</p>
                <p className="stat-value">{stats.totalStock}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭕</div>
              <div className="stat-content">
                <p className="stat-label">Out of Stock</p>
                <p className="stat-value">{stats.issued}</p>
              </div>
            </div>
          </>
        )}
      </div>

      
      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters">
          <select
            className="filter-select"
            value={categoryFilter}
            onChange={(e) => setategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Sort: Title</option>
            <option value="rating">Sort: Rating ⭐</option>
            <option value="price">Sort: Price 💰</option>
            <option value="stock">Sort: Stock</option>
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        {filteredBooks.length > 0 ? (
          filteredBooks.map(book => (
            <div key={book.id} className="book-card">
              <div className="book-image-container">
                <img
                  src={imageR}
                  alt={book.title}
                  className="book-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/70x100?text=No+Image";
                  }}
                />
                <div className="rating-badge">⭐ {book.rating}</div>
              </div>

              <div className="book-details">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-category">{book.category}</p>
                <p className="book-description">{book.description}</p>

                <div className="book-meta">
                  <span
                    className={`stock-badge ${
                      book.availability ? "in-stock" : "out-of-stock"
                    }`}
                  >
                    Stock: {book.stock}
                  </span>
                </div>
              </div>

              <div className="book-actions">
                {book.availability ? (
                  <button
                    className="action-btn issue-btn"
                    onClick={() => issueBook(book.id)}
                    title="Issue this book"
                  >
                    📤 Issue
                  </button>
                ) : (
                  <button className="action-btn disabled-btn" disabled>
                    Out of Stock
                  </button>
                )}

                {user.role === "ADMIN" && (
                  <button
                    className="action-btn return-btn"
                    onClick={() => returnBook(book.id)}
                    title="Add book to inventory"
                  >
                    📥 Return
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No books found matching your search. 📭</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
