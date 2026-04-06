


import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("https://server-render-4v1n.onrender.com/createUser",
       {name,email,age })
    .then(() => navigate("/"))
    .catch(err => console.log(err));
  };

  return (
    <div className=" d-flex justify-content-center align-items-center vh-100 bg-secondary">

      <div className="card p-4" style={{width:"400px"}}>
        <h3 className="text-center">Add User</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              type="text"
              placeholder="Name"
              className="form-control"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              placeholder="Email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              placeholder="Age"
              className="form-control"
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100">Submit</button>

        </form>
      </div>

    </div>
  );
}

export default CreateUser;