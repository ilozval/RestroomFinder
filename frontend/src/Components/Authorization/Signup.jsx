import "./Auth.css"
import { useState } from "react";
import axios from "axios";

function Signup({ switchToLogin }) {
    const [wheelchairAccessible, setWheelchairAccessible] = useState(false);
    const [babyChangingStation, setBabyChangingStation] = useState(false);
    
    const handleSignup = async () => {
        const username = document.querySelector('input[placeholder="Username"]').value;
        const password = document.querySelector('input[placeholder="Password"]').value;
        const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]').value;
      
        if (password !== confirmPassword) {
          alert("Passwords do not match!");
          return;
        }
      
        try {
          const res = await axios.post("http://localhost:8080/api/auth/signup", {
            username,
            password,
            wheelchairAccessible,
            babyChangingStation
          });
      
          alert(res.data.message || "Signup successful!");
          switchToLogin();
        } catch (err) {
          console.error("Signup error:", err);
          alert(err.response?.data?.message || "Signup failed.");
        }
      };
    

    return (
        <div className="signup-container">
            <div className="form-body">
                <h2>Create an Account</h2>
                <div className="form-inputs">
                    <input type="text" placeholder="Username" />
                    <input type="password" placeholder="Password" />
                    <input type="password" placeholder="Confirm Password" />
                </div>

                <div className="checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={wheelchairAccessible}
                            onChange={() => setWheelchairAccessible(!wheelchairAccessible)}
                        />
                        Require Wheelchair Accessible
                    </label>
                    <label>
                        <input
                            type="checkbox"
                            checked={babyChangingStation}
                            onChange={() => setBabyChangingStation(!babyChangingStation)}
                        />
                        Require Baby Changing Station
                    </label>
                </div>
            </div>

            <div className="button-row">
                <button type="submit" onClick={handleSignup}>Create an Account</button>
                <button onClick={switchToLogin}>Log In</button>
            </div>
        </div>
    );
}

export default Signup;