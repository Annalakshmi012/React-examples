import React, { useState } from 'react'

const DisableButton = () => {
    const [value,setValue]=useState('');
    const[isVisible,setIsVisible]=useState(true);
    const handleChange=(e)=>{
        const word=e.target.value;
        setValue(word);
        setIsVisible(word.trim()==='')
        
    }
  return (
    <div>DisableButton
        <input type="text" value={value} onChange={handleChange}/>
        <button disabled={isVisible}>Enter</button>
    </div>
  )
}

export default DisableButton