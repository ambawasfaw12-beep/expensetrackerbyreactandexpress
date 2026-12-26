import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import './Signup.css'


function Signup() {
    const initailState = {
        email: "",
        password: ""
    }

    const [cridential, setCridentail] = useState(initailState)
    const [status, setStatus] = useState({ statusText: "", isError: false })
    const handleCridentail = event => {
        const { name, value } = event.target

        setCridentail(prev => ({ ...prev, [name]: value }))
    }

    return (
        <div className="signup-page">
            <form className="singup">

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