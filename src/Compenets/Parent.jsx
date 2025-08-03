import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const [message,setMessage]=useState("")
  return (
    <div>
        <h3>Message from child:{message}</h3>
        <Child sendMessage={setMessage}/>
    </div>
  )
}

export default Parent

