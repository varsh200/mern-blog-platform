
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function CreatePost() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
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

      const token = localStorage.getItem("token");

      await API.post(
        "/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post created successfully");

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Failed to create post");
    }
  };



  return (

    <div className="flex justify-center items-center min-h-screen">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-[500px]"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Create Post
        </h1>



        <input
          type="text"
          name="title"
          placeholder="Post Title"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <textarea
          name="content"
          placeholder="Post Content"
          rows="6"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <button
          type="submit"
          className="bg-black text-white w-full p-3 rounded"
        >
          Create Post
        </button>

      </form>

    </div>
  );
}

export default CreatePost;
