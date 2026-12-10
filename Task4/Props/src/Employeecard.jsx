import React from 'react'

const Employeecard = ({ name, role, salary, isActive}) => {
  return (
    <div className='card'>
      <h2>{name}</h2>
      <p><strong>Role:</strong> {role}</p>
      <p><strong>Salary:</strong> {salary}</p>

      <p>
        <strong>Status: </strong>
        <span style={{ color : isActive ? "green" : "red" }}>{isActive ? "Active" : "Inactive"}</span>
      </p>
    </div>
  )
}

export default Employeecard
