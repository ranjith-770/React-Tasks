import React, { useEffect } from 'react'

const Child = ({handleCity}) => {
    useEffect(() => {
        console.log("Function recreated");
    },  [handleCity]);
  return (
    <div>
      <h2>Child Component</h2>
      <button onClick={handleCity}>Change City</button>
    </div>
  )
}

export default Child
