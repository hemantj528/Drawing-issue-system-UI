import axios from "axios";
import React, { useEffect, useState } from "react";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [currentPage, setCurrentPage] = useState(0); // zero-based
  const [totalPages, setTotalPages] = useState(0);
  const [userList, setUserList] = useState([]);
  const [role, setRole] = useState("ROLE_USER");
  const [errorMsg, setErrorMsg] = useState('');
  const apiUrl = window.RUNTIME_CONFIG?.API_URL;

  useEffect(() => {
    getAllUser(currentPage)
  }, [currentPage])
  const loggedInUser = localStorage.getItem('username');

  const getAllUser = async (currentPage) => {
    console.log("user " + loggedInUser);
    try {
      const response = await axios.get(`${apiUrl}/auth/users`, {
        params: {
          page: currentPage,
          size: 5
        }
      });
      console.log(response);
      setUserList(response.data.content)
      setTotalPages(response.data.totalPages)

    } catch (error) {
      console.log(error)

    }
  };
  // Add User
  const handleAddUser = async () => {
    if (!name.trim() || !password) return alert("Name and password required");
    try {
      const response = await axios.post(`${apiUrl}/auth/register`, {
        username: name,
        password: password,
        role: role
      });

      setName("");
      setpassword("");
      getAllUser(currentPage);
      setErrorMsg("");
    } catch (error) {
      console.log(error)
      setErrorMsg(error.response.data.message);
    }
  }

  // Delete User
  const handleDeleteUser = async (name) => {
    try {
      const response = await axios.delete(`${apiUrl}/auth/delete/${name}`
      );
      console.log("user deleted")
      getAllUser(currentPage);
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div>
      {errorMsg && <div style={{ color: 'red' }}>{errorMsg}</div>}

      <div>
        <input className="custom-select"
          type="text" required
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input  className="custom-select"
          type="text" required
          placeholder="Enter password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select required style={{ marginRight: "10px" }} value={role} onChange={(e) => setRole(e.target.value)} className="custom-select custom-drop">
          <option value="ROLE_USER">User</option>
          <option value="ROLE_ADMIN">Admin</option>
        </select>
        
        <button style={{ marginRight: "10px" }} type="button" class="btn btn-success" onClick={handleAddUser}>Add User</button>
      </div>
      <div>
        <table className="styled-table">
          <thead>
            <tr style={{textAlign: 'center'}}>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {userList.length === 0 ? (
              <tr><td colSpan="3" align="center">No users added</td></tr>
            ) : (
              userList.map((user) => (
                <tr key={user.id}>
                  <td>{user.username}</td>
                  <td>{user.role}</td>
                  <td>
                    <button type="button" class="btn btn-danger" disabled={loggedInUser === user.username} onClick={() => handleDeleteUser(user.username)} >Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {/* Pagination Controls */}
      <div style={{ marginTop: "10px" }}>
        <button type="button" class="btn btn-light"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button type="button" class="btn btn-light"
            key={i}
            onClick={() => setCurrentPage(i)}
            style={{
              fontWeight: currentPage === i ? "bold" : "normal",
              margin: "0 3px",
            }}
          >
            {i + 1}
          </button>
        ))}

        <button type="button" class="btn btn-light"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1))
          }
          disabled={currentPage === totalPages - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UserManagement;
