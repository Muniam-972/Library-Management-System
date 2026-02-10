export default function Header (){
    function SearchFunc(event){
        const value = event.target.value;
        
    }
    return (
      <div className="Header">
        <h1>My Library</h1>
        <input type="text" placeholder="Search by title or author..." onChange={SearchFunc} name="" id="" />
        <div className="UserInfo">
            <div className="UserLogin">
                <h2>Student User</h2>
            <p>User</p>
            </div>
            <button>Logout</button>
        </div>
  </div>
    );
}