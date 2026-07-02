import React, { useState } from 'react'
import datas from "./datas.json";
const Data = () => {


  const [nData, setnData] = useState(datas);


  return (
    <div>
      <ul>
        {
          datas.map(items =>
            <li key={items.id}>
              {items.name}
              <button>Remove</button>
            </li>
          )
        }

      </ul>
      <button onClick={() => setnData([])}>Clear</button>
    </div>
  )
}

export default Data