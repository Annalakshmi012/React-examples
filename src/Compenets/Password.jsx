import React, { useState } from 'react'

const Password = () => {
    const[isVisible,setIsVisible]=useState(false);
    const togglePassword=()=>{
            setIsVisible(prev=>!prev);
    };
  return (
    <div>Password
        <input type={isVisible?"text":"password"} />
        <button onClick={togglePassword}>{isVisible?"Hide":"Show"}</button>
    </div>
  )
}

export default Password