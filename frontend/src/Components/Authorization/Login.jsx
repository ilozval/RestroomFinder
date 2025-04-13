import "./Auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({ switchToSignup }) {
    const navigate = useNavigate();
    const handleLogin = async () => {
        const username = document.querySelector('input[placeholder="Username"]').value;
        const password = document.querySelector('input[placeholder="Passwod"]').value;
        
      
        try {
          const res = await axios.post("http://localhost:8080/api/auth/login", {
            username,
            password
          });
      
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("user", JSON.stringify(res.data.user));
          alert("Login successful!");
          navigate("/");
      
        } catch (err) {
          console.error("Login error:", err);
          alert(err.response?.data?.message || "Login failed.");
        }
      };

  return (
    <div className="login-container">
      <div className="form-body">
        <h2>Log In</h2>
        <div className="form-inputs">
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Passwod" />
        </div>
      </div>
      <div className="button-row">
        <button type="submit" onClick={handleLogin}>Log In</button>
        <button onClick={switchToSignup}>Create an Account</button>
      </div>
    </div>
  );
}

export default Login;
