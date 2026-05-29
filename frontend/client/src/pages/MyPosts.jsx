
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";

function MyPosts() {

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user")
  );




  const fetchPosts = async () => {

    try {

      setLoading(true);

      const res = await API.get("/posts");

      const myPosts = res.data.filter(
        (post) => post.author?._id === user?._id
      );

      setPosts(myPosts);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };




  const deletePost = async (postId) => {

    try {

      const token = localStorage.getItem("token");

      await API.delete(
        `/posts/${postId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchPosts();

    } catch (error) {

      console.log(error);

      alert("Failed to delete post");
    }
  };




  useEffect(() => {

    fetchPosts();

  }, []);




  if (loading) {

    return (

      <div className="p-10 text-xl">
        Loading your posts...
      </div>
    );
  }




  return (

    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        My Posts
      </h1>



      {posts.length === 0 ? (

        <p className="text-gray-500 text-lg">
          You haven't created any posts yet
        </p>

      ) : (

        <div className="space-y-6">

          {posts.map((post) => (

            <div
              key={post._id}
              className="border p-6 rounded-xl shadow hover:shadow-lg transition"
            >

              <h2 className="text-2xl font-bold mb-4">
                {post.title}
              </h2>



              <p className="mb-4">
                {post.content.substring(0, 120)}...
              </p>



              <div className="flex gap-6">

                <Link
                  to={`/post/${post._id}`}
                  className="text-blue-500 font-semibold"
                >
                  Read More
                </Link>



                <Link
                  to={`/edit/${post._id}`}
                  className="text-green-500 font-semibold"
                >
                  Edit
                </Link>



                <button
                  onClick={() => deletePost(post._id)}
                  className="text-red-500 font-semibold"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyPosts;

