import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'


function Sign() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });
  const [image, setImage] = useState(null);

  const [errors, setErrors] = useState({});


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, [name]: value
    })
  }
  const validateForm = () => {
    let newErrors = {};
    //name
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required"
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be atleast 3 letter"
    }

    //email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim() === "") {
      newErrors.email = "Email is required"
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email"
    }
    //phone
    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = "Enter a valid Phone number"
    }

    //password
    if (!formData.password.trim()) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be atleast 6 letters"
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  //submit

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      const userData = new FormData();
      userData.append("name", formData.name);
      userData.append("email", formData.email);
      userData.append("phone", formData.phone);
      userData.append("password", formData.password);
      if(image){
        userData.append("image",image); //must match upload.single("image")
      }

      try {
        const response = await fetch("http://localhost:5000/signup", {
          method: "POST",
          // headers: {
          //   "Content-Type": "application/json",
          // },
          // body: JSON.stringify(userData),
          body:userData,
        });

        const data = await response.json();

        if (response.ok) {
          Swal.fire({
            title: "Signup Successful",
            text: "Your account has been created successfully.",
            icon: "success",
          });

          setFormData({
            name: "",
            email: "",
            phone: "",
            password: "",
          });

          setErrors({});
          navigate("/login");
        } else {
          Swal.fire({
            title: "Signup Failed",
            text: data.message || "Something went wrong.",
            icon: "error",
          });
        }
      } catch (error) {
        console.error("Signup Error:", error);

        Swal.fire({
          title: "Server Error",
          text: "Unable to connect to the server.",
          icon: "error",
        });
      }
    }
  };

  return (
    <div style={{ width: "400px", margin: "10px auto", padding: "25px", border: "1px solid #ddd", borderRadius: "10px" }}>
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input type="text" name='name' value={formData.name} onChange={handleChange} placeholder='Enter your Name' style={{ width: "100%", padding: "10px", margin: "5px, 0px" }} />
        {errors.name && (
          <p style={{ color: "red" }}>{errors.name}</p>
        )}
        <label htmlFor="">Email: </label>
        <input type="email" name='email' value={formData.email} onChange={handleChange} placeholder='Enter your Email' style={{ width: "100%", padding: "10px", margin: "5px, 0px" }} />
        {errors.email && (
          <p style={{ color: "red" }}>{errors.email}</p>
        )}
        <label htmlFor="">Phone: </label>
        <input type="text" name='phone' value={formData.phone} onChange={handleChange} placeholder='Enter your Phone' style={{ width: "100%", padding: "10px", margin: "5px, 0px" }} />
        {errors.phone && (
          <p style={{ color: "red" }}>{errors.phone}</p>
        )}
        <label htmlFor="">Password: </label>
        <input type="text" name='password' value={formData.password} onChange={handleChange} placeholder='Enter your Phone' style={{ width: "100%", padding: "10px", margin: "5px, 0px" }} />
        {errors.password && (
          <p style={{ color: "red" }}>{errors.password}</p>
        )}
        <label >Image</label>
        <input type="file" accept='image/*' onChange={(e) => setImage(e.target.files[0])}
        style={{widows:"100%",padding:"10px",margin:"5px 0"}} />
        <button type='submit' style={{ width: "100%", padding: "12px", marginTop: "15px", background: "blue", color: "white", border: "none", borderRadius: "5px", marginBottom: "20px" }}>Signup</button>
      </form>
    </div>

  )
}

export default Sign;