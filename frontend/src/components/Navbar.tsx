import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar: React.FC = () =>{
    return(
        <nav className="navbar">
            <h2 className="logo">Grievance System</h2>
            <div className="nav-links">
                <Link to="/">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/submitgrievance">Submit Grievance</Link>
            </div>
        </nav>
    );
};
export default Navbar;