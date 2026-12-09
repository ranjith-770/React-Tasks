import React from 'react'
import {useNavigate} from 'react-router-dom'

const Quiz = () => {
    const navigate = useNavigate()

  return (
    <div className='quiz'>

      <div className='quiz1'>  
      <h1>Quiz Question</h1>
      <p>Which hook is used for programatic navigation in React Router?</p>
    </div>

      <div className='quiz2'>
        <label>
            <input type='radio' name='q1' />useNavigate
        </label>
        <label>
            <input type='radio' name='q1' />useReducer
        </label>
        <label>
            <input type='radio' name='q1' />useCallback
        </label>
      </div>

      <div className='quiz3'>
        <button onClick={() => navigate(-1)}>Back</button>
        <button onClick={() => navigate('/result')}>Finish</button>
      </div>
    </div>
  )
}

export default Quiz
