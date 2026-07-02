import React, { useState } from 'react'

function Form() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const handleName = (e) => {
    console.log(e.target.value)
    setname(e.target.value);
  }
  const handleEmail = (e) => {
    console.log(e.target.value)
    setemail(e.target.value)
  }
  return (
    <div>
      <label >
        Name:
        <input type="text" value={name} onChange={handleName} />
      </label>
      <label ><br />
        Email:
        <input type="text" value={email} onChange={handleEmail} />
      </label>

    </div>
  )
}

export default Form