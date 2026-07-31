import { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    const res = await axios.post(
      "http://localhost:5000/api/users/login",
      {
        email,
        password
      }
    );

    alert(res.data);
  };

  return (
    <div className="container mt-5">

      <h1>Login</h1>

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
        className="btn btn-primary"
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default Login;