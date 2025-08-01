import { useRef } from "react";
import axios from "axios";
import '../css/form.css';
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const userName = useRef();
    const password = useRef();

    let usenavigate = useNavigate();

    const onSubmitHandler = (e) => {
        e.preventDefault();
        //console.log(userName.current.value);
        //console.log(password.current.value);


        axios.post(`http://localhost:8081/auth/login`, {
            username: userName.current.value,
            password: password.current.value
        }).then(result => {
            console.log(result.data);
            localStorage.setItem("username", userName.current.value)
            localStorage.setItem("jwt-token", JSON.stringify(result.data.token));

            if(result.data.userRole === "ROLE_ADMIN"){
                usenavigate("/home")
            }else {
                usenavigate("/user-home");
            }
           
            
        }).catch(error => {
            console.log(error);
            window.alert("Please login with correct credentials")
        })





    }

    return (
        <form className="container" onSubmit={onSubmitHandler}>
            <div className="form-container">
                <div class="mb-3 ">
                    <label for="exampleInputEmail1" class="form-label text-login">User Name</label>
                    <input type="text" ref={userName} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="User Name" required="true" />
                </div>
                <div class="mb-3">
                    <label for="exampleInputPassword1" class="form-label text-login">Password</label>
                    <input type="password" ref={password} class="form-control" id="exampleInputPassword1" placeholder="Password" required="true" />
                </div>

                <button type="submit" class="btn btn-primary">Login</button>

            </div>
        </form>
    );
}
export default Login;