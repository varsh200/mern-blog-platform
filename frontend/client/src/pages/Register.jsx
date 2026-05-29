
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };



  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        "/auth/register",
        formData
      );

      console.log(res.data);

      alert("Registration successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration failed");
    }
  };



  return (

    <div className="flex justify-center items-center min-h-screen">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-[400px]"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
        </h1>



        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <button
          type="submit"
          className="bg-black text-white w-full p-3 rounded"
        >
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;

