import React, { useEffect, useState } from "react";
import axios from "axios";
const Form = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  async  function handleSubmit(e) {
    e.preventDefault();
    try {
          const res = await axios.post(
        "http://localhost:3000/user/login",
        {
          username: formData.username,
          password: formData.password,
        }
      );

      console.log("Response:", res.data);
    } catch (error) {
       console.error("Error:",error.message); 
    }
  }

//   useEffect(() => {
//     async function data() {

//       const data = await axios.post("http://localhost:3000/user/login", { username: formData.username, XYZ: formData.password })

//       console.log(data.data)
//       // SVGMetadataElement()
//     }
//     data()
//   }, [])

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Form;
