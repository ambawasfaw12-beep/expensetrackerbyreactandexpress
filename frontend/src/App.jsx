import { Routes, Route } from "react-router-dom"
import Login from "./login/Login.jsx"
import Signup from "./signup/Signup.jsx"

function App() {
  return(
 <Routes>
  <Route path="/login" element={<Login/>}/>
  <Route path="/signup" element={<Signup/>}/>
 </Routes>
  )
}

export default App