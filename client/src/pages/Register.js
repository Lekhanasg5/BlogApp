import { useState } from "react";
import axios from "axios";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    console.log("Button Clicked");

    try {

      const response = await axios.post(
        "http://localhost:5000/api/users/register",
        {
          name: name,
          email: email,
          password: password
        }
      );

      alert(response.data);

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }
  };

  return (

    <div className="container mt-5">

      <h2>Register</h2>

      <input
        type="text"
        placeholder="Enter Name"
        className="form-control mb-3"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        className="form-control mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        className="form-control mb-3"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-success"
        onClick={handleRegister}
      >
        Register
      </button>

    </div>
  );
}

export default Register;