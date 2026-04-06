



import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://server-render-4v1n.onrender.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete("https://server-render-4v1n.onrender.com/deleteUser/" + id)
      .then(() => window.location.reload())
      .catch(err => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary">

      <div className="bg-white p-4 rounded" style={{width: "700px"}}>

        <h2 className="text-center mb-3">User List</h2>

        <Link to="/create" className="btn btn-primary mb-3">
          Add+
        </Link>

        <table className="table table-bordered text-center">

          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
                  <Link
                    to={"/update/" + user._id}
                    className="btn btn-sm btn-primary me-2"
                  >
                    Update
                  </Link>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Users;












