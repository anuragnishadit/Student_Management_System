import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    // Input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Form validation
    const validateForm = () => {

        let newErrors = {};

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (formData.email.trim() === "") {
            newErrors.email = "Email is required";
        }
        else if (!emailPattern.test(formData.email)) {
            newErrors.email = "Enter a valid email";
        }

        // Password validation
        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }
        else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit
    
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("isLoggedIn", "true");

      // Save user details, not the password
      localStorage.setItem("user", JSON.stringify(data.signup));

      Swal.fire({
        title: "Login Successful",
        text: `Welcome ${data.signup.name}`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/dashboard");
    } else {
      Swal.fire({
        title: "Login Failed",
        text: data.message || "Invalid Email or Password",
        icon: "error",
      });
    }
  } catch (error) {
    console.error("Login Error:", error);

    Swal.fire({
      title: "Server Error",
      text: "Unable to connect to the server.",
      icon: "error",
    });
  }
};


    return (
        <div
            style={{
                width: "400px",
                margin: "100px auto",
                padding: "25px",
                border: "1px solid #ddd",
                borderRadius: "10px"
            }}
        >

            <h2>Login Form</h2>

            <form onSubmit={handleSubmit}>

                {/* Email */}
                <label>Email:</label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your Email"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "5px 0px"
                    }}
                />

                {errors.email && (
                    <p style={{ color: "red" }}>
                        {errors.email}
                    </p>
                )}


                {/* Password */}
                <label>Password:</label>

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your Password"
                    style={{
                        width: "100%",
                        padding: "10px",
                        margin: "5px 0px"
                    }}
                />

                {errors.password && (
                    <p style={{ color: "red" }}>
                        {errors.password}
                    </p>
                )}


                {/* Login button */}
                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginTop: "15px",
                        background: "blue",
                        color: "white",
                        border: "none",
                        borderRadius: "5px"
                    }}
                >
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;