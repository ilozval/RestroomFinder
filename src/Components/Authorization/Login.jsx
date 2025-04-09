import "./Auth.css"

function Login({switchToSignup}) {
    return (
        <div className="login-container">
            <div className="form-body">
                <h2>Log In</h2>
                <div className="form-inputs">
                    <input type="text" placeholder="Username"/>
                    <input type="password" placeholder="Passwod"/>
                </div>
            </div>
            <div className="button-row">
                <button type="submit">Log In</button>
                <button onClick={switchToSignup}>Create an Account</button>
            </div>
        </div>
    );
}

export default Login;
