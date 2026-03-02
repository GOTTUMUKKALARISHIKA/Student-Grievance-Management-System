import type React from "react";
import {useState} from "react";
import type { ChangeEvent,FormEvent} from "react";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const navigate = useNavigate();

    const handleSubmit = (e:FormEvent<HTMLFormElement>):void =>{
        e.preventDefault();
        if(!email||!password){
            alert("Fill all the required fields");
            return;
        }
        alert("logged Successful");
        navigate("/dashboard");
    }

    const handleEmailChange = (e:ChangeEvent<HTMLInputElement>):void => {
        setEmail(e.target.value);
    };
    const handlePasswordChange = (e:ChangeEvent<HTMLInputElement>):void => {
        setPassword(e.target.value);
    };

    return (
        <div className='login-container'>
            <h2>Student Login</h2>
            <form onSubmit={handleSubmit}>
            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={handleEmailChange}
            />
            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={handlePasswordChange}
            />
            <button type="submit">Login</button>
            </form>
        </div>
    );

};
export default Login;