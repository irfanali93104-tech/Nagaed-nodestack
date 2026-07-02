import React from 'react'
import MobileList from './MobileList'
import Practice from './Practice'

// const book1 = {
//   image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/7/n/-original-imagzm8qzhpuwrak.jpeg?q=70",
//   title: "Redmi 12",
//   price: "$100"
// }

// const book2 = {
//   image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/a/c/k/-original-imagtc5fuzkvczr7.jpeg?q=70",
//   title: "iphone 15pro",
//   price: "$500"
// }

// using Array concept

const books = [{
  image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/7/n/-original-imagzm8qzhpuwrak.jpeg?q=70",
  title: "Redmi 12",
  price: "$100"
},

{
  image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/a/c/k/-original-imagtc5fuzkvczr7.jpeg?q=70",
  title: "iphone 15pro",
  price: "$500"
},
{
  image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/o/c/6/edge-50-pb2w0000in-motorola-original-imah3anbj72hbtfz.jpeg?q=70",
  title: "motorola edge 50 fusion",
  price: "$500"
}
]

export default function Mobile() {

  return (
    <div>
      <Practice image={book1.image} title={book1.title} price={book1.price} />
      <Practice image={book2.image} title={book2.title} price={book2.price} />

      {/* {books.map((ele) => {

        return <MobileList image={ele.image} title={ele.title} price={ele.price} />
      })} */}




    </div>
  )
}
