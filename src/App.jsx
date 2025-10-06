import { useState } from 'react'
import './App.css'
import Register from './components/Register'
import Login from './components/Login'

function App() {
  const [count, setCount] = useState(0);
  const [shownForm, setShownForm] = useState("lgin");

  return (
    <>
      {shownForm === "login" ? <Login /> : <Register />}
    </>
  )
}

export default App
