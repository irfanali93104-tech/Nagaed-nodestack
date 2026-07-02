import React from 'react'

export default function MobileList(props) {
  // const { image, title, price } = props;



  return (
    <div className='main'>
      {console.log(props)}

      <img className="image" src={image} />
      <h1>{title}</h1>
      <p>{price}</p>
      <button>Add to Cart</button>

    </div>


  )
}

