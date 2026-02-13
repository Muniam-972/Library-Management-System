import "./Dashboard.css";

const Dashboard = ({ user, books, issueBook, returnBook }) => {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">
        Dashboard
        <span className="role-badge">{user.role}</span>
      </h2>

      <div className="dashboard-content">
        {books.map(book => (
          <div key={book.id} className="book-row">
            <div>
              <strong>{book.title}</strong>
              <p className="author">{book.author}</p>
            </div>

            <div>
              {book.issuedTo ? (
                <>
                  <span className="issued">
                    Issued to: {book.issuedTo}
                  </span>
                  {(user.role !== "USER" ||
                    book.issuedTo === user.username) && (
                    <button
                      className="return-btn"
                      onClick={() => returnBook(book.id)}
                    >
                      Return
                    </button>
                  )}
                </>
              ) : (
                <button
                  className="issue-btn"
                  onClick={() => issueBook(book.id)}
                >
                  Issue
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
