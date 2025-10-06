import React from 'react'
import './Login.css'

const Login = () => {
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
            <div className="form-field buttons">
                <button id="loginButton">Login</button>
                <button id="registerButton">Register</button>
            </div>
            <div className="form-field">
                <a href='#'>Forgot your password?</a>
            </div>
            <div className="form-field">
                <button id="guestLogin">Enter as a guest</button>
            </div>
        </form>
    </div>
  )
}

// login = () => {
//     //TODO: login processing in the backend;
// }

// register = () => {
//     //Context API?
//     // setState(shownForm) = "register"; <- this crashes the app, research props usage for state management
// }

// //left TODO: state management, add event listeners to the buttons (and link), implement login with hostinger mysql database -> how?

export default Login