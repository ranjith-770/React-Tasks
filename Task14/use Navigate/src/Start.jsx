import React from 'react'
import {useNavigate} from 'react-router-dom'

const Start = () => {
    const navigate = useNavigate()

  return (
    <div className='start'>
      <h1>Welcome to React Quiz</h1>
      <button className='startbtn' onClick={() => navigate("/quiz")}>Start Quiz</button>
    </div>
  )
}

export default Start
