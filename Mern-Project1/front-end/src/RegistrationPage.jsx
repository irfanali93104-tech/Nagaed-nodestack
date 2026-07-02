import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function RegistrationPage() {
  const [registrationData, setRegistrationData] = useState({
    username: '',
    password: ''
  })
  const handleRegistrationonChange = (e) => {
    const { name, value } = e.target;

    setRegistrationData((prevData) => ({
      ...prevData,
      [name]: value,
    })

    )
  }

  const handleRegistrationonSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/register', registrationData);
      console.log(response.data);
    }
    catch (error) {
      console.log(error)
    }
    setRegistrationData({
      username: '',
      password: ''
    })
  }
  return (
    <div>
      <h1>Registration Form</h1>
      <form onSubmit={handleRegistrationonSubmit}>
        <input type="text"
          name='username'
          placeholder='username'
          value={registrationData.username}
          onChange={handleRegistrationonChange}
          required
        />

        <input type="password"
          name='password'
          placeholder='password'
          value={registrationData.password}
          onChange={handleRegistrationonChange}
          required
        />
        <button type='submit'>Register</button>
        <p>
          Already registered?
          <Link to="/login">Login Here</Link>
        </p>
      </form>

    </div>
  )
}

export default RegistrationPage