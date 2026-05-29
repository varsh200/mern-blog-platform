
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";

function Home() {

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);




  const fetchPosts = async () => {

    try {

      setLoading(true);

      const res = await API.get("/posts");

      setPosts(res.data);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };




  useEffect(() => {

    fetchPosts();

  }, []);




  if (loading) {

    return (

      <div className="p-10 text-xl">
        Loading posts...
      </div>
    );
  }




  return (

    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        Explore Latest Blogs
      </h1>



      {posts.length === 0 ? (

        <p className="text-gray-500 text-lg">
          No blogs available
        </p>

      ) : (

        <div className="space-y-6">

          {posts.map((post) => (

            <div
              key={post._id}
              className="border p-6 rounded-xl shadow"
            >

              <h2 className="text-2xl font-bold mb-2">
                {post.title}
              </h2>



              <p className="text-gray-600 mb-4">
                By {post.author?.username}
              </p>



              <p className="mb-4">
                {post.content.substring(0, 150)}...
              </p>



              <Link
                to={`/post/${post._id}`}
                className="text-blue-500"
              >
                Read More
              </Link>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Home;

