import React from 'react'
import Employeecard  from './Employeecard'
import './style.css'

const App = () => {
  
  return (
    <div className='container'>
      <h1>Employee Directory</h1>

      <div className='cards'>
        <Employeecard name="Naveen" role="FullStack Developer" salary="55000" isActive={true} />
        <Employeecard name="Dinesh" role="UI/UX Designer" salary="40000" isActive={false} />
        <Employeecard name="Gokul" role="Backend Developer" salary="45000" isActive={true} />
      </div>
    </div>
  )
}

export default App
