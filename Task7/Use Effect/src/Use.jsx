import React  from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Use = () => {
  const [name, setName] = useState("")
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("Component rendered")
  })

  useEffect(() =>{
    console.log("Page loaded")
  }, [])

  useEffect(() =>{
    document.title = name ? "Hello, " +name : "Hello, X"
  }, [name])

  return (
    <div className='card'>
      <div className='first'>
        <label>Name : </label>
            <input type='text' value={name} onChange={(e) => setName(e.target.value)} placeholder='Type your name'/>
      </div>

      <div>
       <p>Count : {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    </div>
  )
}

export default Use
