import { useParams, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import Confirmation from "./ConformationModel"; 
import ModeContext from "../context/modeContext";
import "./PostDetails.css";

function PostDetails() {
  const { postId } = useParams(); 
  const navigate = useNavigate();
  const ctx = useContext(ModeContext);
  const loginData = JSON.parse(localStorage.getItem('loginData')) || {};

  const [showConfirm, setShowConfirm] = useState(false);

  const postData = JSON.parse(localStorage.getItem("postData")) || [];
  const filterData = postData.find((item) => item.id === postId);

  const handleConfirmDelete = () => {
    const updatedData = postData.filter((item) => item.id !== postId);
    localStorage.setItem("postData", JSON.stringify(updatedData));
    setShowConfirm(false);
    navigate("/");
  };

  if (!filterData) {
    return <h2 style={{ textAlign: 'center', marginTop: '100px', color: ctx.mode === 'dark' ? '#fff' : '#000' }}>Post Not Found</h2>;
  }

  return (
    <div className={`details-page-wrapper ${ctx.mode === 'dark' ? 'details-dark' : 'details-light'}`}>
      <div className="container-post">
        <div className="post-image">
          <img src={filterData.image} alt="post" />
        </div>

        <div className="post-content">
          <h2>{filterData.title}</h2>
          <p>{filterData.body}</p>
          
          {(loginData.role === 'Admin' || loginData.role === 'admin') && (
            <div className="detail-buttons">
              <button 
                className="btn btn-edit" 
                onClick={() => navigate("/new-post", { state: { id: postId } })}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => setShowConfirm(true)}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {showConfirm && (
        <Confirmation
          title="Delete Post?"
          description="Are you sure you want to delete this post? This action cannot be undone."
          onClose={() => setShowConfirm(false)}
          onConfirm={handleConfirmDelete}
          confirmBtnText="Delete"
        />
      )}
    </div>
  );
}

export default PostDetails;