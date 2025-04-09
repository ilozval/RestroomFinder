import Login from "./Login";
import Signup from "./Signup";
import toiletImg from '../../assets/toilet.png';
import "./Auth.css"

function Auth({isLogin, setIsLogin}) {
    return (
        <div className="auth-container">
            <div className="auth-left">
                <h1>Welcome to our Restroom Finder App!</h1>
                <img src={toiletImg} alt="Toilet" />
                <p>Sign in or create a free Account.</p>
            </div>
            <div className="auth-right">
                <div className="auth-card">
                    {isLogin?
                        (<Login switchToSignup={() => setIsLogin(false)} />) 
                        :
                        (<Signup switchToLogin={() => setIsLogin(true)} />)
                    }
                </div>
            </div>
        </div>
    );
}

export default Auth;
