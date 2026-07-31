import { useState } from "react";
import axios from "axios";

function CreateBlog() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/blogs/create",
        {
          title: title,
          description: description,
          author: "Lekhana"
        }
      );

      console.log(res.data);

      alert("Blog Created");

    } catch (error) {

      console.log(error);

      alert("Error");
    }
  };

  return (

    <div className="container mt-5">

      <h2>Create Blog</h2>

      <input
        type="text"
        placeholder="Enter Title"
        className="form-control mb-3"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter Description"
        className="form-control mb-3"
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>

      <button
        className="btn btn-dark"
        onClick={handleCreate}
      >
        Create Blog
      </button>

    </div>
  );
}

export default CreateBlog;