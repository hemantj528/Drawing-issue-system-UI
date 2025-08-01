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

  useEffect(() => {
    getAllUser(currentPage)
  }, [currentPage])
  const loggedInUser = localStorage.getItem('username');

  const getAllUser = async (currentPage) => {
    console.log("user " + loggedInUser);
    try {
      const response = await axios.get(`http://localhost:8081/auth/users`, {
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
      const response = await axios.post("http://localhost:8081/auth/register", {
        username: name,
        password: password,
        role: role
      });

      setName("");
      setpassword("");
      getAllUser(currentPage);
    } catch (error) {
      console.log(error)
      console.log("error in user adding")
    }
  }

  // Delete User
  const handleDeleteUser = async (name) => {
    try {
      const response = await axios.delete(`http://localhost:8081/auth/delete/${name}`
      );
      console.log("user deleted")
      getAllUser(currentPage);
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div>
      <h2>User Management</h2>

      {/* Form */}
      <div>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="ROLE_USER">User</option>
          <option value="ROLE_ADMIN">Admin</option>
        </select><br />
        <button onClick={handleAddUser}>Add User</button>
      </div>

      <table class="table">
        <thead>
          <tr>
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
                <td>{user.name}</td><td>{user.username}</td>
                <td>{user.name}</td><td>{user.role}</td>
                <td>
                  <button disabled={loggedInUser === user.username} onClick={() => handleDeleteUser(user.username)} >Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>


      {/* Pagination Controls */}
      <div style={{ marginTop: "10px" }}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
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

        <button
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
