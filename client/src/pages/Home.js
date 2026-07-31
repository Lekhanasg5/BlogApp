import { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {

    fetchBlogs();

  }, []);

  const fetchBlogs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/blogs"
      );

      console.log(res.data);

      setBlogs(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <h1>All Blogs</h1>

      {
        blogs.map((blog) => (

          <div
            key={blog._id}
            className="card p-3 mb-3"
          >

            <h3>{blog.title}</h3>

            <p>{blog.description}</p>

            <small>{blog.author}</small>

          </div>
        ))
      }

    </div>
  );
}

export default Home;