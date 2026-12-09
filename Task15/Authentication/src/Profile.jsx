import React from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = ({setIsAuth}) => {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem("isAuth")
        setIsAuth(false)
        navigate("/")
    }

  return (
    <div className='prof'>
      <h1>Student Profile</h1>

      <div className='para'>
      <p>Logged in as: <strong>student@gmail.com</strong></p>
      <p style={{color: "green"}}>Authentication Status: Verified</p>
        </div>

      <button className='profbtn' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Profile
