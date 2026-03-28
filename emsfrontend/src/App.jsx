import { BrowserRouter, Route, Routes } from "react-router-dom"
import Employee from "./Components/Employee"
import AddEmp from "./Components/AddEmp"
import UpdateEmp from "./Components/Updateemp"
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Employee/>}/>
      <Route path="/add" element={<AddEmp/>}/>
      <Route path="/update/:id" element={<UpdateEmp/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
