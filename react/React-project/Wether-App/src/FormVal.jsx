import React, { useState } from 'react'

function FormVal() {
  const [name, setname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [errors, setErrors] = useState('');

  const ValidateForm = () => {
    const errors = {};

    if (!name) {
      errors.name = 'Name is Required';
    }
    if (!email) {
      errors.email = "Email is Required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Email is invalid';
    }
    if (!password) {
      errors.password = 'Password is Required';
    } else if (password.length < 6) {
      errors.password = 'Password must be 6 character';
    }
    if (!confirmPassword) {
      errors.confirmPassword = 'CONFIRMPassword is Required';
    } else if (password != confirmPassword) {
      errors.confirmpassword = 'Password Do NOT MATCH';
    }
    if (!age) {
      errors.age = 'Age is Required';
    } else if (isNaN(age) || age < 18) {
      errors.age = 'Age must be a nuber and at least 18'
    }
    if (!gender) {
      errors.gender = 'Gender is required'
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = ValidateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {

    }
  }



  return (
    <center>
      <div>
        <h1>Form Validation</h1>
        <form onChange={handleSubmit}>
          <div>
            <label htmlFor="">Name:</label>
            <input type="name" value={name} onChange={(e) => setname(e.target.value)} />
          </div><br />
          <div>
            <label htmlFor="">Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {errors.email}
          </div><br />
          <div>
            <label htmlFor="">Password:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {errors.password}
          </div><br />
          <div>
            <label htmlFor="">Confirm Password:</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            {errors.confirmPassword}
          </div><br />
          <div>
            <label htmlFor="">Age:</label>
            <input type="text" value={age} onChange={(e) => setAge(e.target.value)} />
            {errors.age}
          </div><br />
          <div>
            <label htmlFor="">Gender:</label>

            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Transgender</option>
            </select>
            {errors.gender}
          </div><br />
          <button>Submit</button>
        </form>
      </div>
    </center>

  )
}

export default FormVal