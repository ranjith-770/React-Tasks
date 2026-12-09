import React, {useState} from 'react'
import { useNavigate } from  'react-router-dom'
const Login = ({ setIsAuth }) => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const handleLogin = (e) => {
        e.preventDefault()

    if (!email.trim() || !password.trim()){
        setError("Both email and password are required.")
        return
    }
    if (email === "student@gmail.com" && password === "react123"){
        setError("")
        localStorage.setItem("isAuth", "true")
        setIsAuth(true)
        navigate("/profile")
    }else{
        setError("Invalid Email or Password.")
    }
    }
  return (
    <div className='log'>
      <h1>Student Login</h1>

      <form onSubmit={handleLogin}>
        <input className='int1' type='email' placeholder='Email(student@gmail.com)' value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className='int2' type='password' placeholder='Password(react123)' value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p style={{color: 'red'}}>{error}</p>}

        <button  className='btn' type='submit'>Login</button>
      </form>
    </div>
  )
}
export default Login
