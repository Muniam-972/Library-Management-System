const Header = ({ user, logout }) => {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo">📚 Library System</div>
        <span className="tagline">Manage Your Library Efficiently</span>
      </div>
      {user && (
        <div className="header-right">
          <div className="user-card">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;