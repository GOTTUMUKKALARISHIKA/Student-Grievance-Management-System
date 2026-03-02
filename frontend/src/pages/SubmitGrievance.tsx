import {useState} from 'react';
import type { ChangeEvent, FormEvent } from "react";
import "../styles/SubmitGrievance.css";

const SubmitGrievance: React.FC = () =>{

    const [title,setTitle] = useState<string>("");
    const [description,setDescription] = useState<string>("");
    const [category,setCategory] = useState<string>("");

    const handleSubmit = (e: FormEvent<HTMLFormElement>):void => {
        e.preventDefault();

        if (!title || !description || !category) {
        alert("Please fill all the fields");
        return;
        }
        const newGrievance = {
            id: Date.now(),
            title,
            description,
            category,
            status: "Pending",
        };

        const existing = localStorage.getItem("grievances");

        const grievances = existing ? JSON.parse(existing) : [];

        grievances.push(newGrievance);

        localStorage.setItem("grievances", JSON.stringify(grievances));
        alert("Grievance Submitted Successfully!");
    };

    const handleTitle = (e:ChangeEvent<HTMLInputElement>): void =>{
        setTitle(e.target.value)
    }

    const handleDescription = (e:ChangeEvent<HTMLTextAreaElement>): void =>{
        setDescription(e.target.value)
    }

    const handleCategory = (e:ChangeEvent<HTMLSelectElement>): void =>{
        setCategory(e.target.value)
    }

    return(
        <div className="grievance-container">
            <h2>Submit Grievance</h2>

            <form onSubmit={handleSubmit}>
                <input
                type="text"
                placeholder="Enter Grievance Title"
                value={title}
                onChange={handleTitle}
                />
                <textarea
                placeholder="Enter Description"
                value={description}
                onChange={handleDescription}
                />
                <select
                    value={category}
                    onChange={handleCategory}
                >
                    <option value="">Select Category</option>
                    <option value="Academic">Academic</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Other">Other</option>
                </select>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};
export default SubmitGrievance;