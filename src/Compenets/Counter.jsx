import React, { useState } from 'react'

const Counter = () => {
    const[value,setValue]=useState(0);
  return (
    <div>Counter <br/>{value}

        <button onClick={()=>setValue(value+1)}>count</button>
    </div>
  )
}

export default Counter