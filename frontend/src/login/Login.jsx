import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  return (
    <div className='login-page'>
      <form className='login'>
        <h1>Welcome back</h1>
        <div className='box'>
          <label htmlFor="email">Email : </label>
          <input type="email" name="email" id="email" placeholder='example@gami.com' />
        </div>
        <div className='box'>
          <label htmlFor="password">Password :</label>
          <input type="password" name="password" id="password" />
        </div>

        <button className='loginBtn' type='submit'>Login</button>
        <p>Don't have an Account ? <Link to={'/signup'}>Sign up</Link></p>
      </form>
    </div>
  );
}

export default Login;
