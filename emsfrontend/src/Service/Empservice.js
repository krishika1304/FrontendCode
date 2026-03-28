import axios from "axios"

const apiurl="http://localhost:8080/employee"

export const getemp=()=>{
    return axios.get(apiurl);
}

export const addemp=(employee)=>{
    return axios.post(apiurl,employee);
}

export const getempbyid=(id)=>{
    return axios.get(`${apiurl}/${id}`);
}
export const updateemployee=(id,employee)=>{
    return axios.put(`${apiurl}/${id}`,employee);
}


export const deleteemp = (id) => {
    return axios.delete(`${apiurl}/${id}`);
}
