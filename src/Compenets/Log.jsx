import React, { useState } from 'react'

const Log = () => {
    const [log,setLog]=useState(false);
  return (
    <div>
        {log?<h1>WELCOME BACK</h1>:<h1>Please log in</h1>}
        <button  onClick={()=>setLog(!log)}>{log?"Logout":"Login"}</button>
    </div>
  )
}

export default Log