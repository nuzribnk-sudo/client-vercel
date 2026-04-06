import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function UpdateUser() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    axios.get("https://server-render-4v1n.onrender.com/getUser/" + id)
    .then(res => {
      setName(res.data.name);
      setEmail(res.data.email);
      setAge(res.data.age);
    })
    .catch(err => console.log(err));
  }, []);

  const updateUser = (e) => {
    e.preventDefault();

    axios.put("https://server-render-4v1n.onrender.com/updateUser/" + id, { name, email, age })
    .then(() => navigate("/"))
    .catch(err => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary">

      <div className="bg-white p-4 rounded" style={{width:"400px"}}>
        <h3>Update User</h3>

        <form onSubmit={updateUser}>

          <input
            className="form-control mb-2"
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            className="form-control mb-2"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            className="form-control mb-2"
            type="text"
            placeholder="Age"
            value={age}
            onChange={(e)=>setAge(e.target.value)}
          />

          <button className="btn btn-primary w-100">Update</button>

        </form>
      </div>

    </div>
  );
}

export default UpdateUser;



