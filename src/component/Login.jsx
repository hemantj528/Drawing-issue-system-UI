import { useRef, useState } from "react";
import axios from "axios";
import '../css/form.css';
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const userName = useRef();
    const password = useRef();
    const [errorMsg, setErrorMsg] = useState('');
    const apiUrl = window.RUNTIME_CONFIG?.API_URL;

    let usenavigate = useNavigate();

    const onSubmitHandler = (e) => {
        e.preventDefault();
        //console.log(userName.current.value);
        //console.log(password.current.value);


        axios.post(`${apiUrl}/auth/login`, {
            username: userName.current.value,
            password: password.current.value
        }).then(result => {
            console.log(result.data);
            localStorage.setItem("username", userName.current.value)
            localStorage.setItem("jwt-token", JSON.stringify(result.data.token));

            if (result.data.userRole.includes("ROLE_ADMIN")) {
                usenavigate("/home")
            } else {
                usenavigate("/user-home");
            }


        }).catch(error => {
            console.log(error);
            setErrorMsg(error.response.data.message);
        })





    }

    return (
        <div className="login-container">
            <form className="login-card" onSubmit={onSubmitHandler}>
                <h2>Login</h2>

                <label htmlFor="username">Username</label>
                <input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    ref={userName}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    ref={password}
                    required
                />

                <button type="submit">Login</button>
                {errorMsg && <div style={{ color: 'red' }}>{errorMsg}</div>}
                </form>
    </div>
    );
}
export default Login;