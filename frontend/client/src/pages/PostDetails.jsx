
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import API from "../services/api";

function PostDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);

  const [comments, setComments] = useState([]);

  const [text, setText] = useState("");




  const fetchPost = async () => {

    try {

      const res = await API.get(`/posts/${id}`);

      setPost(res.data);

    } catch (error) {

      console.log(error);
    }
  };




  const fetchComments = async () => {

    try {

      const res = await API.get(`/comments/${id}`);

      setComments(res.data);

    } catch (error) {

      console.log(error);
    }
  };




  const addComment = async (e) => {

    e.preventDefault();
    const token = localStorage.getItem("token"); 
    if (!token) { return alert("Please login first"); }
    try {

      const token = localStorage.getItem("token");

      await API.post(
        `/comments/${id}`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setText("");

      fetchComments();

    } catch (error) {

      console.log(error);

      alert("Failed to add comment");
    }
    
  };

const deletePost = async () => {

  try {

    const token = localStorage.getItem("token");

    await API.delete(
      `/posts/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Post deleted");

    navigate("/");

  } catch (error) {

    console.log(error);

    alert("Failed to delete post");
  }
};


const deleteComment = async (commentId) => {

  try {

    const token = localStorage.getItem("token");

    await API.delete(
      `/comments/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchComments();

  } catch (error) {

    console.log(error);

    alert("Failed to delete comment");
  }
};



  useEffect(() => {

    fetchPost();

    fetchComments();

  }, []);




  if (!post) {

    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }


const user = JSON.parse(
  localStorage.getItem("user")
);




  return (

    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-4">
        {post.title}
      </h1>



      <p className="text-gray-600 mb-6">
        By {post.author?.username}
      </p>
    
{user?._id === post.author?._id && (

  <button
    onClick={deletePost}
    className="bg-red-500 text-white px-4 py-2 rounded mb-6"
  >
    Delete Post
  </button>
)}




      <div className="mb-10 text-lg">
        {post.content}
      </div>

    

      <hr className="my-8" />



      <h2 className="text-2xl font-bold mb-4">
        Comments
      </h2>



      <form
        onSubmit={addComment}
        className="mb-6"
      >

        <textarea
          placeholder="Write a comment..."
          className="w-full border p-3 rounded mb-4"
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />



        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded"
        >
          Add Comment
        </button>

      </form>



      <div className="space-y-4">

        {comments.map((comment) => (

          <div
            key={comment._id}
            className="border p-4 rounded"
          >

            <p className="font-bold">
              {comment.user?.username}
            </p>



            <p>
              {comment.text}
            </p>
              
{user?._id === comment.user?._id && (

  <button
    onClick={() => deleteComment(comment._id)}
    className="text-red-500 mt-2"
  >
    Delete
  </button>
  
)}





          </div>
        ))}

      </div>

    </div>
  );
}

export default PostDetails;

