import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import './Signup.css'


function Signup() {
    const initailState = {
        email: "",
        password: "",
        userName: ""
    }

    const navigate = useNavigate()
    const [cridential, setCridentail] = useState(initailState)
    const [status, setStatus] = useState({ statusText: "", isError: false })
    const handleCridentail = event => {
        const { name, value } = event.target
        setCridentail(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async event => {
        event.preventDefault()
        try {

            const response = await axios.post(`http://localhost:3000/register`, cridential)

            const { message } = response.data

            if (message === "An account with this email already exists") {
                setStatus({
                    statusText: "login email alreay exist",
                    isError: true
                })
            } else if (message === "Account created successfully") {
                setStatus({
                    statusText: "Registerd",
                    isError: false
                })
                navigate('/login')
            }
        }
        catch (err) {
            setStatus({
                statusText: "Sign up falied",
                isError: true
            })
        }
    }

    return (
        <div className="signup-page">
            <form className="singup" onSubmit={handleSubmit}>

                <h1>Create Account</h1>

                <div className="box">
                    <label htmlFor="password">Email :</label>
                    <input type="email" name="email" id="email" value={cridential.email} onChange={handleCridentail} required />
                </div>

                <div className="box">
                    <label htmlFor="password">Password :</label>
                    <input type="password" name="password" id="password" value={cridential.password} onChange={handleCridentail} required />
                </div>

                <div className="box">
                    <label htmlFor="password">User Name :</label>
                    <input type="text" name="userName" id="userName" value={cridential.userName} onChange={handleCridentail} required />
                </div>

                <button type="submit" className="loginBtn">Sign up</button>

                <p>already have account ? <Link className="signup-link" to={'/login'}>log in</Link></p>

                <p className={status.isError ? 'err' : 'message'}>{status.statusText}</p>
            </form>
        </div>
    )
}

export default Signup