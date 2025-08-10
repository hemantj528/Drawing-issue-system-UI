import axios from "axios";
import { useEffect, useState } from "react";
import { CSVLink } from "react-csv";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpeg"


function AdminHeader() {
  useEffect(() => {
    if (localStorage.getItem('username') == null) {
      navigagte('/login');
    }
  })
  const navigagte = useNavigate();
  const [active, setActive] = useState('home');
const apiUrl = window.RUNTIME_CONFIG?.API_URL;
  const [csvData, setCsvData] = useState([]);
  const [isReady, setIsReady] = useState(false);
const today = new Date();
const formatted = today.toISOString().split('T')[0];
const fname = "drawingdetails"+ formatted+".csv"; 
  const headers = [
    { label: "Product Number", key: "productNumber" },
    { label: "Revisio No", key: "revisionNo" },
    { label: "Document Name", key: "documentName" },
    { label: "Upload Date", key: "uploadDate"},
    { label: "Description", key: "description"}
  ];

  const fetchDataAndPrepareCSV = async () => {
    try {
      const response = await axios.get(`${apiUrl}/pdf/documents/download`); // <-- Replace with your API endpoint
      const data = response.data;
      console.log("csv data")
      console.log(response)
      setCsvData(data);
      setIsReady(true);

      // Trigger download after short delay
      setTimeout(() => {
        document.getElementById('csv-download-link').click();
        setIsReady(false); // Reset after download
      }, 100);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  }

    let usenavigate = useNavigate();

    function userLogOUt() {
      localStorage.clear();
      usenavigate("/login");
    }
    return (<>
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Logo" style={{ height: '40px' }} />
          <ul className="navbar-links">
            <li><Link to="/home" className={active === 'home' ? 'active' : ''} onClick={() => setActive('home')}>Home</Link></li>
            <li><Link to="/add-drawing" className={active === 'drawing' ? 'active' : ''} onClick={() => setActive('drawing')}>Drawing</Link></li>
            <li><Link to="/user-managment" className={active === 'user-management' ? 'active' : ''} onClick={() => setActive('user-management')}>User Managment</Link></li>
            <li><Link to="/pdf-upload" className={active === 'upload' ? 'active' : ''} onClick={() => setActive('upload')}>Upload</Link></li>
            <button onClick={fetchDataAndPrepareCSV} className="btn btn-primary">
              Download Users CSV
            </button>{isReady && (
              <CSVLink
                id="csv-download-link"
                data={csvData}
                headers={headers}
                filename={fname}
                style={{ display: "none" }}
              />
            )}    </ul>
        </div>
        <button className="logout-button" onClick={userLogOUt}>Logout</button>
      </nav>


    </>);
  }
  export default AdminHeader;