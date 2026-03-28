import { getempbyid, updateemployee } from "../Service/Empservice";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Updateemp(){

    const[firstname,setname]=useState("");
    const[emailid,setemail]=useState("");
    const[salary,setsalary]=useState("");

    const navigate = useNavigate();

    const{id}=useParams();
    
    useEffect(()=>{
        getempbyid(id).then((res)=>{
            setname(res.data.firstname);
            setemail(res.data.emailid);
            setsalary(res.data.salary);
        })
    },[id]);

    const updateemp = (e) => {
        e.preventDefault();
        const employee = {id, firstname, emailid, salary};
        updateemployee(id,employee).then(() => { 
            navigate("/");
        })
    }

    return(
        <div>
            <form onSubmit={updateemp}>
                <label>Id</label>
                <input type="number" value={id} readOnly/>

                <label>FirstName</label>
                <input type="text" value={firstname} onChange={(e)=>setname(e.target.value)}/>

                <label>Emailid</label>
                <input type="email" value={emailid} onChange={(e)=>setemail(e.target.value)}/>

                <label>Salary</label>
                <input type="number" value={salary} onChange={(e)=>setsalary(e.target.value)}/>

                <button>Update</button>
            </form>
        </div>
    )
}

export default Updateemp;