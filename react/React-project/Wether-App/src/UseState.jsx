import React, { useState } from 'react'

function UseState() {
  const [count, setcount] = useState(0);
  const handleClick = () => {
    setcount(count + 1);
    setcount(count - 1);
  }
  return (
    <div>
      <center>
        <h1>{count}</h1>
        <button onClick={handleClick}>+</button>
        <button onClick={handleClick}>-</button>
      </center>
    </div>
  )
}

export default UseState