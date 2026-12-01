import React from 'react'

const Ui = () => {
    const container ={
    border:'2px solid black',
    height:'200px',
    width:'200px',
    backgroundColor:'wheat',
    marginTop:'100px',
    marginLeft:'400px',

    
    
  }
  return (
    <div>
       <div style={container}>
      <div>
      <h3 style={{color:'brown', fontSize : '20px', paddingLeft:'60px'}}>Premium</h3>

       <p style={{color:'green', fontSize:'15px', paddingLeft: '70px'}}>₹899</p>

      <ul style={{color:'black', fontSize:'15px', paddingLeft:'60px'}}>
        <li>Unlimited uses</li>
        <li>Use 2 devices</li>
        <li>High Priority</li>
      </ul>

       <button>Buy Now</button>
</div>
  
</div>
 
    </div>
  )
}

export default Ui
