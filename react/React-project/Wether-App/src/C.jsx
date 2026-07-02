import React, { useContext } from 'react'
import { GreetContext, } from './A'

export default function C() {
  const useCon = useContext(GreetContext);

  // const useCon2 = useContext(G)

  return (
    <div>
      <h1>Greet: {useCon.greet} {useCon.greet2} </h1>






      {/* <GreetContext.Consumer>
        {
          (val) => {
            return <h1>Greet:{val}</h1>
          }
        }
      </GreetContext.Consumer> */}
    </div>
  )
}

