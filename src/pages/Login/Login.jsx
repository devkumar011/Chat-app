import React from 'react';
import './Login.css'
import assets from '../../assets/assets'

const Login = () => {
  return (
    <div className='login'>
       <img src={assets.logo_big} alt="" className="logo" />
       <form  className="login-form">
        <h2>Sign Up</h2>
        <input type="text" placeholder='username' className="form" required/>
        <input type="email" placeholder ='Email address'className="form-input" />
        <input type="password" placeholder='password' className="form-input" />
        <button type='submit'>Sign Up</button>
        <div className="login-term">
        <input type="checkbox" />
        <p>Agree to the terms of use and privacy policy.</p>
         </div>  
       </form>
       </div>
   
  
  )
}

export default Login