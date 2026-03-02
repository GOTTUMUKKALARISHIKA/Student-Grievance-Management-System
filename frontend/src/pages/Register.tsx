import {useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import "../styles/Register.css";

const Register:React.FC =() =>{ 
    const [name,setName] = useState<string>("");
    const [email,setEmail] = useState<string>("");
    const [password,setPassword] = useState<string>("");


    const handleSubmit = (e:FormEvent<HTMLFormElement>):void =>{
        e.preventDefault();

        if(!name||!email||!password){
            alert("Please fill all the fields");
            return;
        }
        alert("Registration Successful!");

    };
    const handleNameChange = (e:ChangeEvent<HTMLInputElement>):void =>{
        setName(e.target.value);
    };
    const handleEmailChange = (e:ChangeEvent<HTMLInputElement>):void =>{
        setEmail(e.target.value);
    };
    const handlePasswordChange = (e:ChangeEvent<HTMLInputElement>):void =>{
        setPassword(e.target.value);
    };
    return(
        <div className="register-container">
            <h2>Student Registration</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={handleNameChange}
                />
                <input 
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={handleEmailChange}
                    
                />
                <input 
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={handlePasswordChange}
                />
                <button type="submit">Register</button>
            </form>
        </div>

    );
}
export default Register;