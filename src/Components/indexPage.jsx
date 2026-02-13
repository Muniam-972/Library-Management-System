import { useState } from "react";

const IndexPage = ({ login }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }

    if (!password) {
      setError("Please enter a password");
      return;
    }

    if (password.length < 3) {
      setError("Password must be at least 3 characters");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const success = login(username.trim(), password);
      if (!success) {
        setError("Invalid credentials. Try admin/admin123 or user/user123");
        setPassword("");
      }
      setIsLoading(false);
    }, 500);
  };

  const fillDemo = (user, pass) => {
    setUsername(user);
    setPassword(pass);
    setError("");
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">📚 Library Management System</h1>
            <p className="login-subtitle">Sign in to manage your library</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                className="login-input"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                className="login-input"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {error && <p className="error-text">⚠️ {error}</p>}

            <button
              className="login-btn"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="demo-section">
            <p className="demo-title">Demo Credentials:</p>
            <div className="demo-buttons">
              <button
                className="demo-btn admin"
                onClick={() => fillDemo("admin", "admin123")}
                type="button"
              >
                Admin
              </button>
              <button
                className="demo-btn user"
                onClick={() => fillDemo("user", "user123")}
                type="button"
              >
                User
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;
