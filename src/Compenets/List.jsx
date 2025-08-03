import React from 'react'

const List = () => {
    const items=["apple","banana","carrot"]
  return (
    <div>
        <ul>
            {items.map((item,index)=>(<li key={index}>{item}</li>))}
        </ul>
    </div>
  )
}

export default List