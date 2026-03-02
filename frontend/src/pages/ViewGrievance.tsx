import { useState } from "react";
import { useEffect } from "react";
import "../styles/ViewGrievance.css"

interface Grievance{
    id:number;
    title:string;
    description: string;
    category: string;
    status: string;
}



const ViewGrievance = () =>{
    const [grievances,setGrievances] = useState<Grievance[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem("grievances");
        if (stored) {
            setGrievances(JSON.parse(stored));
        }
    }, []);

    return(
        <div className="view-conatiner">
            <h2>View Grievances</h2>

            {grievances.length == 0 ? (<p>No grievances submitted yet</p>):
            (
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grievances.map((item)=>(
                            <tr key={item.id}>
                                <td>{item.title}</td>
                                <td>{item.description}</td>
                                <td>{item.category}</td>
                                <td>{item.status}</td>
                            </tr>
                        ))
                        }
                    </tbody>
                </table>
            )
            }

        </div>
    );

}
export default ViewGrievance;