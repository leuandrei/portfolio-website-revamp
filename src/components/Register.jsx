import React from 'react'
import './Register.css'

const Register = () => {
  return (
    <div className="form-container">
        <form action="" className="form">
            <div className="form-field">
                <label htmlFor="username">Username: </label>
                <input type="text" id="username" />
            </div>
            <div className="form-field">
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" />
            </div>
            <div className="form-field">
                <label htmlFor="password">Confirm Password: </label>
                <input type="password" id="password" />
            </div>
            <div className="form-field">
                <label htmlFor="email">Email: </label>
                <input type="email" id="email" />
            </div>
            <div className="form-field">
                <button id="loginButton">Login</button>
                <button id="registerButton">Register</button>
            </div>
            <div className="form-field">
                <button id="guestLogin">Enter as a guest</button>
            </div>
        </form>
    </div>
  )
}

export default Register