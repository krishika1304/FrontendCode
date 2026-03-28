import {useState,useEffect} from 'react'
import {useNavigate} from "react-router-dom"
import {getemp,deleteemp} from '../Service/Empservice'
function Employee(){

    const[employees,setemp]=useState([]);

    const navigate=useNavigate();
    
    useEffect(()=>{
        listemp();
    },[])

    const listemp=()=>{
        getemp().then((res)=>{
            setemp(res.data);
        })
    }

    const deleteemployee=(id)=>{
        deleteemp(id).then((res)=>{
            listemp();
        })
    }
    return(
        <div>
            <h2 className="text-center">List Of Employees</h2>
            <button className="btn btn-primary" onClick={()=>navigate("/add")}>Add Employee</button>
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>First Name</th>
                        <th>Emailid</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employees.map(emp=>(
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.firstname}</td>
                                <td>{emp.emailid}</td>
                                <td>{emp.salary}</td>
                                <td><button className='btn btn-danger' onClick={()=>deleteemployee(emp.id)}>Delete</button>&nbsp;&nbsp;&nbsp;
                                <button type="submit" className='btn btn-success' onClick={()=>navigate(`/update/${emp.id}`)}>Edit</button></td>
                            </tr>
                    ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default Employee