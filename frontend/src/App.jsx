import { Routes, Route } from "react-router-dom"
import Login from "./login/Login.jsx"
import Signup from "./signup/Signup.jsx"
import Dashboard from "./Dashboard/Dashboard.jsx"

function App() {
  return(
 <Routes>
  <Route path="/" element={<Login/>}/>
  <Route path="/signup" element={<Signup/>}/>
  <Route path="/dashboard" element={<Dashboard/>} />
 </Routes>
  )
}

export default App