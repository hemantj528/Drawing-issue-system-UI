import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function UserHeader() {
    useEffect(()=>{
        if(localStorage.getItem('username') == null){
            navigagte('/login');
        }
    })
    const navigagte = useNavigate();
 const [active, setActive] = useState('user-home');
    function userLogOUt() {
        localStorage.clear();
        navigagte("/login");
    }
   return (<>
 <nav className="navbar">
  <div className="navbar-left">
    <div className="navbar-logo">MyApp</div>
    <ul className="navbar-links">
      <li><Link to="/user-home" className={active === 'user-home' ? 'active' : ''} onClick={() => setActive('user-home')}>Home</Link></li>
      <li><Link to="/product-drawing" className={active === 'user-drawing' ? 'active' : ''} onClick={() => setActive('user-drawing')}>Drawing</Link></li>
    </ul></div>
    <button className="logout-button" onClick={userLogOUt}>Logout</button>
  
</nav>

   </>);
}
export default UserHeader;