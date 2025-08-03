import React from 'react'

const Child = ({sendMessage}) => {
  return (
    <div>Child
        <button onClick={()=>sendMessage("Hello meg from Child!")}>
            Send message to parents
        </button>
    </div>
  )
}

export default Child