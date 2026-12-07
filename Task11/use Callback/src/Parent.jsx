import React, { useState, useCallback } from 'react'
import Child from './Child';

const Parent = () => { 
    const [count, setCount] = useState(0);
    const [city, setCity] = useState("Rasipuram");

    const handleCity = useCallback(() => {
        setCity((prevCity) => prevCity === "Rasipuram" ? "Namakkal" : "Salem");
    }, [city])
  return (
    <div>
      <h2>Parent</h2>
      <p>Count :{count}</p>
      <p>City :{city}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment Count
      </button>

      <Child handleCity={handleCity}/>
    </div>
  )
}

export default Parent
