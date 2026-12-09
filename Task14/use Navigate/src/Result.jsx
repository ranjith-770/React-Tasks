import React from 'react'
import { useNavigate } from 'react-router-dom'

const Result = () => {
    const navigate = useNavigate()

  return (
    <div className='result'>
    <h1>Quiz Completed!</h1>
    <button onClick={() => navigate("/")}>Home</button>  
    </div>
  )
}

export default Result
