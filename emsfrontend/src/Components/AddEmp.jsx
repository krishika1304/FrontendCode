import { addemp } from "../Service/Empservice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddEmp(){
    const[id,setid]=useState("");
    const[firstname,setname]=useState("");
    const[emailid,setemail]=useState("");
    const[salary,setsalary]=useState("");

    const navigate=useNavigate();

    const saveemp=(e)=>{
        e.preventDefault();
        const employee={id,firstname,emailid,salary}; 
        addemp(employee).then(()=>{
            navigate("/");
        })
    }

    return(
        <div>
            <h3 className="text-center">Add Employees</h3>
            <form onSubmit={saveemp}>
                <label>Id:</label>
                <input type="number" value={id} onChange={(e)=>setid(e.target.value)}/>
                <label>First Name</label>
                <input type="text" value={firstname} onChange={(e)=>setname(e.target.value)}/>
                <label>EmailId</label>
                <input type="email" value={emailid} onChange={(e)=>setemail(e.target.value)}/>
                <label>Salary</label>
                <input type="number" value={salary} onChange={(e)=>setsalary(e.target.value)}/>
                <button className="btn btn-success">Save</button>
            </form>
        </div>
    )
}
export default AddEmp;