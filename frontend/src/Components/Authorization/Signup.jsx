import "./Auth.css"
import { useState } from "react";

function Signup({ switchToLogin }) {
    const [wheelchairAccessible, setWheelchairAccessible] = useState(false);
    const [babyChangingStation, setBabyChangingStation] = useState(false);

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
                <button type="submit">Create an Account</button>
                <button onClick={switchToLogin}>Log In</button>
            </div>
        </div>
    );
}

export default Signup;