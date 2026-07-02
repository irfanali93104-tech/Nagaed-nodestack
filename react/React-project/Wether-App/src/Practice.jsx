import React from 'react'

export default function Practice(props) {
  // const [image, title, price] = props;
  return (
    <div>
      <img src={image} />
      <div>
        <h2>{title}</h2>
        <p>{price}</p>
        <button>Add to Cart</button>
      </div>
    </div>

  )
}
