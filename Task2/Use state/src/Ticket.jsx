import React from 'react'
import { useState } from 'react'
const Ticket = () => {
    const [ticket, setTicket] = useState(0)

 const add = () => {
    if(ticket +1 <=10)
        setTicket(prev => prev + 1)
    }
    const add2 = () => {
        if(ticket + 2 <=10){
        setTicket(ticket + 2)
    }
}
    const remove = () => {
        if(ticket > 0)
        setTicket(ticket - 1)
    }
    const clear = () => {
        setTicket(0)
    }
  return (
    <div className='container'>
        <div>
      <h1>Ticket Booking Counter</h1>
      </div>

     <div>
        {ticket}
    </div>

      <div className='btn'>
        <button onClick={add}>Add Ticket</button>
        <button onClick={add2}>Add 2</button>
        <button onClick={remove}>Remove Ticket</button>
        <button onClick={clear}>Clear</button>
      </div>
    </div>
  )
}

export default Ticket
