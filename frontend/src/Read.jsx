import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Read = ({ setPostCount }) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const getData = async () => {
    try {
      const response = await fetch("http://localhost:5000");
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Something went wrong");
      } else {
        setData(result);
        setPostCount(result.length);
      }
    } catch (error) {
      setError(error.message || "Network error");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (res.ok) {
        const updatedData = data.filter((item) => item._id !== id);
        setData(updatedData);
        setPostCount(updatedData.length);
      } else {
        alert(result.error || "Delete failed");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">All Posts</h3>
      {error && <p className="text-danger text-center">{error}</p>}
      <div className="row d-flex justify-content-center">
        {data.length === 0 ? (
          <p className="text-center">Loading...</p>
        ) : (
          data.map((item, index) => (
            <div className="card text-center m-2" style={{ width: "18rem" }} key={index}>
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{item.email}</h6>
                <p className="card-text">Age: {item.age}</p>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="btn btn-danger m-1"
                >
                  Delete
                </button>
                <button
                  className="btn btn-warning m-1"
                  onClick={() => navigate(`/edit/${item._id}`)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Read;
