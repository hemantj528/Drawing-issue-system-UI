import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client';
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import axios from 'axios'
import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom'
import Header from './component/Header.jsx'
import Login from './component/Login.jsx'
import Home from './component/Home.jsx';
import AddDrawing from './component/AddDrawing.jsx';
import PdfUploader from './component/PdfUploader.jsx';
import UserManagement from './component/UserManagement.jsx';
import UserHeader from './component/UserHeader.jsx';
import AdminHeader from './component/AdminHeader.jsx';
import UserDrawing from './component/UserDrawing.jsx';

axios.interceptors.request.use((request)=>{
  const token = JSON.parse(localStorage.getItem('jwt-token'));
  const apiUrl = window.RUNTIME_CONFIG?.API_URL;
  if(request.url===`${apiUrl}/auth/login`){
    return request;
  }
  request.headers.Authorization=`Bearer ${token}`;
  console.log(request);
  return request;

})

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      // Handle token expiration or forbidden access
      alert("Session expired. Please log in again.");
      console.log("loged out")
      localStorage.removeItem("jwt-token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  })
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Navigate to="/login"/> },
      {
        path: "/home",
        element: <><AdminHeader/>, <Home/></>
      }, {
    path: "/add-drawing",
    element:<><AdminHeader/>, <AddDrawing/></>,
  },
  {
    path: "/pdf-upload",
    element:<><AdminHeader/>, <PdfUploader/></>,
  },
    {
    path: "/user-managment",
    element:<><AdminHeader/>, <UserManagement/></>,
  },
  {
    path: "/user-home",
    element:<><UserHeader/>,<Home/></>,
  },
  {
    path: "/product-drawing",
    element:<><UserHeader/>,<UserDrawing/></>,
  }
     
      
    ],
  },{
    path: "/login",
    element: <Login/>,
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
