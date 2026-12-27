import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'
import './Login.css';

function Login() {

  const initailState = {
    email: "",
    password: ""
  }

  const [cridential, setCridentail] = useState(initailState)
  const [status, setStatus] = useState({ statusText: "", isError: false })
  const navigate = useNavigate()

  const handleCridentail = event => {
    const { name, value } = event.target
    setCridentail(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async event => {
    event.preventDefault()

    try {
      const response = await axios.post(`http://localhost:3000/login`, cridential)
      const { message, token } = response.data

      if (token) {
        localStorage.setItem("jwtToken", token)
      }

      if(message === 'Login successful'){
         navigate('/dashboard')
      }

      setStatus({
        statusText: message,
        isError: false
      })

    }
    catch (err) {
      setStatus({
        statusText: "Login falied",
        isError: true
      })
    }
  }

  return (
    <div className='login-page'>
      <form className='login' onSubmit={handleSubmit}>

        <h1>Welcome back</h1>

        <div className='box'>
          <label htmlFor="email">Email : </label>
          <input type="email" name="email" id="email" placeholder='example@gmail.com' value={cridential.email} onChange={handleCridentail} required />
        </div>

        <div className='box'>
          <label htmlFor="password">Password :</label>
          <input type="password" name="password" id="password" value={cridential.password} onChange={handleCridentail} required />
        </div>

        <button className='loginBtn' type='submit'>Log in</button>

        <p>Don't have an Account ? <Link className='signup-link' to={'/signup'}>Sign up</Link></p>

        <p className={status.isError ? 'err' : 'message'}>{status.statusText}</p>

      </form>
    </div>
  );
}

export default Login;
