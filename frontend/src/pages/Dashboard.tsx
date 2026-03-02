import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css"


const Dashboard = () =>{
    const navigate = useNavigate();

    return(
        <div className="dashboard-container">
            <h2>Welcome to Student Grievance Dashboard</h2>
            <div className="dashboard-buttons">
                <button onClick={()=> navigate("/submitgrievance")}>
                    Submit Grievance</button>
                <button onClick={()=> navigate("/viewgrievance")}>
                    View Grievance</button>
            </div>

        </div>

    );

}
export default Dashboard;