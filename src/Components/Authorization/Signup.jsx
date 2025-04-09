import "./Auth.css"

function Signup({switchToLogin}) {
    return(
        <div className="signup-container">
            <div className="form-body">
                <h2>Create an Account</h2>
                <div className="form-inputs">
                    <input type="text" placeholder="Username"/>
                    <input type="password" placeholder="Password"/>
                    <input type="password" placeholder="Confirm Password" />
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

