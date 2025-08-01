import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminHeader() {
    useEffect(()=>{
        if(localStorage.getItem('username') == null){
            navigagte('/login');
        }
    })
    const navigagte = useNavigate();


    let usenavigate = useNavigate();

    function userLogOUt() {
        localStorage.clear();
        usenavigate("/login");
    }
   return (<>
   <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
         <li><Link to="/home">
                    <a class="nav-link active" aria-current="page" href="#">Home</a></Link></li>
                <li><Link to="/add-drawing">
                    <a class="nav-link active" aria-current="page" href="#">Drawings</a></Link></li>
                <li><Link to="/user-managment">
                    <a class="nav-link active" aria-current="page" href="#">User Managment</a></Link></li>
                    <li><Link to="/pdf-upload">
                    <a class="nav-link active" aria-current="page" href="#">Upload</a></Link></li>
                    <li><button class="nav-link active nav-btn" aria-current="page" onClick={userLogOUt}>Logout</button></li>
      </ul>
    </div>
  </div>
</nav>
   </>);
}
export default AdminHeader;