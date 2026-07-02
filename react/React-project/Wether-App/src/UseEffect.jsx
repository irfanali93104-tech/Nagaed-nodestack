import React, { useEffect, useState } from 'react'

function UseEffect() {
  const [clicked, setClicked] = useState();
  const [count, setcount] = useState(0);
  useEffect(() => {
    alert('we r in the useState');
  }, [clicked])
  return (
    <div>
      <button onClick={() => setClicked('subscribe')}>Subscribe</button>
      <br />
      <hr />
      <button onClick={() => setClicked('To')}>To</button>
      <br />
      <hr />
      <button onClick={() => setClicked('DropXoUT')}>DropXoUT</button>
      <h1>{clicked}</h1>
      <button onClick={() => { setcount(count + 1) }}>Increment</button>
      <h1>{count}</h1>
    </div>
  )
}

export default UseEffect