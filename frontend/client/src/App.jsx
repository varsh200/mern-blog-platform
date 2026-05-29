
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import CreatePost from "./pages/CreatePost";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetails from "./pages/PostDetails";
import EditPost from "./pages/EditPost";
import MyPosts from "./pages/MyPosts";
import Footer from "./components/Footer";
function App() {

  return (

    <BrowserRouter>
     <Navbar />
      <Routes>
          
<Route
  path="/create"
  element={
    <ProtectedRoute>
      <CreatePost />
    </ProtectedRoute>
  }
/>
<Route
  path="/myposts"
  element={
    <ProtectedRoute>
      <MyPosts />
    </ProtectedRoute>
  }
/>
<Route
  path="/edit/:id"
  element={
    <ProtectedRoute>
      <EditPost />
    </ProtectedRoute>
  }
/>


        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        
<Route
  path="/post/:id"
  element={<PostDetails />}
/>


      </Routes>
        <Footer />
    </BrowserRouter>
  );
}

export default App;

