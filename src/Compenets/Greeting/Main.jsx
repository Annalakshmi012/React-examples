import React, { useState } from 'react'
import Greeting from './Greeting';

const Main = () => {
    const[name,setName]=useState('');
  
  return (
    <div>Main
        <input type="text" value={name}  onChange={(e)=>setName(e.target.value)}/>
{/* 
        <Greeting data={name}/> */}
    </div>
  )
}

export default Main