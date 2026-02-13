const Header = ({user,logout}) =>{
    return (
        <header className="app-header">
            <div className="logo">
📚 LMS
            </div>
            {user &&(
                <div className="header-right">
                    <span className="user-info">
                        {user.username} ({user.role})

                    </span>
                    <button className="logout-btn" onClick={logout}>Logout</button>

                </div>
            )}

        </header>
    );
}
export default Header;