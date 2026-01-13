import React from 'react'

const card = (props) => {
  
  return (
     <div className='card'>
      <img src ={props.img} alt=""></img>
            <h1>{props.user}, {props.time}</h1>
           
            <p>From the Youtube Channel Sheryiansh Coding School</p>
            <button>View profile</button>
          </div>

)
}


export default card

