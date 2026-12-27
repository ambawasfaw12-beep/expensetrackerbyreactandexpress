import { Routes, Route } from "react-router-dom"
import Login from "./login/Login.jsx"
import Signup from "./signup/Signup.jsx"
import Dashboard from "./Dashboard/Dashboard.jsx"
import Analytics from "./analytics/Analytics.jsx"
import Goal from "./goal/Goal.jsx"
import Budget from "./budget/Budget.jsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/goal" element={<Goal />} />
      <Route path="/budget" element={<Budget />} />
    </Routes>
  )
}

export default App