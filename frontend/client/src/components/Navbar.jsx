
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");



  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };



  return (

    <nav className="bg-black text-white p-4 flex justify-between">

      <h1 className="text-xl font-bold">
        Blog Platform
      </h1>



      <div className="space-x-4">

        <Link to="/">Home</Link>



        {!token ? (

          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
            <Link to="/create">Create</Link>
          </>

        ) : (
           
          <>
  <Link to="/myposts">My Posts</Link>

  <Link to="/create">Create Post</Link>

  <button onClick={handleLogout}>
    Logout
  </button>
</>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
