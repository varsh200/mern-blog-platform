
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../services/api";

function EditPost() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });




  const fetchPost = async () => {

    try {

      const res = await API.get(`/posts/${id}`);

      setFormData({
        title: res.data.title,
        content: res.data.content,
      });

    } catch (error) {

      console.log(error);
    }
  };




  useEffect(() => {

    fetchPost();

  }, []);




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

      await API.put(
        `/posts/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post updated");

      navigate(`/post/${id}`);

    } catch (error) {

      console.log(error);

      alert("Failed to update post");
    }
  };




  return (

    <div className="flex justify-center items-center min-h-screen">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-[500px]"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Edit Post
        </h1>



        <input
          type="text"
          name="title"
          value={formData.title}
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <textarea
          name="content"
          rows="6"
          value={formData.content}
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />



        <button
          type="submit"
          className="bg-black text-white w-full p-3 rounded"
        >
          Update Post
        </button>

      </form>

    </div>
  );
}

export default EditPost;

