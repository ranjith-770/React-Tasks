import React, { useState } from 'react'

const Input = () => {
    const [username, setUsername] = useState("")
    const [useremail, setUseremail] = useState("")
    const [userrating, setUserrating] = useState("")
    const [usermessage, setUsermessage] = useState("")
   
    const handleSubmit = (e) => {
        e.preventDefault()

        const feedbackData ={
        name:username,
        email:useremail,
        ratting : userrating,
        message: usermessage,
    }
    console.log(feedbackData)

    setUsername("")
    setUseremail("")
    setUserrating("")
    setUsermessage("")
    
    }

  return (
    <div id='all'>
        <h1>Feedback Form</h1>
          <form onSubmit={handleSubmit}>
<div className='boxes'>
        <div className='box'>
       
        <label> Name    :</label>
     <input type="text"   placeholder="Type your Name" value={username} onChange={(e) => setUsername(e.target.value)}/>
    <br />

     <label>Email :</label>
      <input type="email" placeholder="Type your Email" value={useremail} onChange={(e) => setUseremail(e.target.value)}/>
    <br/>

      <label>Rating (1 to 5):</label>
      <input type="number" min="1" max="5" placeholder="Type your Rating" value={userrating} onChange={(e) => setUserrating(e.target.value)}/>
    <br/>

      <label>Message Field :</label>
      <input type="text"  placeholder="Type your thoughts" value={usermessage} onChange={(e) => setUsermessage(e.target.value)}/>
        <br/>
<button type='submit'>Submit</button>

      </div>
</div>
      </form>

      <hr/>

      <div>
        <h3>Live Preview</h3>
        <p><strong>Name :</strong> {username}</p>
        <p><strong>Email :</strong>{useremail}</p>
        <p><strong>Rating :</strong>{userrating}</p>
        <p><strong>Message Field :</strong>{usermessage}</p>
      </div>

    </div>
  )
}

export default Input