import React, { useState } from 'react'

const ToggleFile = () => {
    const[visible,SetVisible]=useState(false);
    const toggle=()=>{
        SetVisible(prev=> !prev);
    }
  return (
    <div><button onClick={()=>SetVisible(prev=> !prev)}>
        {visible?"hide":"show"}</button>
        {visible && (<p>THIS IS SHOW</p>)}
        </div>
  )
}

export default ToggleFile