import React , { useState }from 'react'

export default function Userform() {
 const [formData, setFormData] = useState({
    username: '',
    password: '',
    age: '',
    state: '',
    gender: '',
    contractAccepted: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
   
    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
      <div>
        <h1>user registration</h1>
  <label>
    Username: <input type="text" name="username" onChange={handleChange} required />
  </label>
</div>


      <div>
  <label>
    Password: <input type="password" name="password" onChange={handleChange} required />
  </label>
</div>


    <div>
  <label>Age: <input type="number" name="age" onChange={handleChange} required /></label>
</div>


      <div>
  <label>
    State: 
    <select name="state" onChange={handleChange} required>
      <option value="">--Select--</option>
      <option value="TG">TG</option>
      <option value="AP">AP</option>
      <option value="TN">TN</option>
    </select>
  </label>
</div>

      <div>
        <label>Gender: </label>
        <input
          type="radio"
          name="gender"
          value="M"
          checked={formData.gender === "M"}
          onChange={handleChange}
        /> Male
        <input
          type="radio"
          name="gender"
          value="F"
          checked={formData.gender === "F"}
          onChange={handleChange}
        /> Female
      </div>

      <div>
        <input
          type="checkbox"
          name="contractAccepted"
          checked={formData.contractAccepted}
          onChange={handleChange}
        />
        <label> I accept the contract</label>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}