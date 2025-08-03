import React, { use, useRef, useState } from 'react'

const Example = () => {
    const[lists,setLists]=useState([]);
    const inputRef=useRef(null);
  return (
    <div>Example
        <input type="text"  ref={inputRef}/>
        <button onClick={()=>setLists([...lists,inputRef.current.value])}>Click</button>
       {lists.map((list,index)=> {return <h2 key={index}>{list}</h2>
})}
    </div>
  )
}

export default Example