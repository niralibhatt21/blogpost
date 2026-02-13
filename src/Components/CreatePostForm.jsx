import { useEffect, useState } from "react";
import "./CreatePostForm.css"; 
import { v4 as uuidv4 } from "uuid";
import { useLocation, useNavigate } from "react-router-dom";

function CreatePostForm() {
  const [text, setText] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState("");

  const [textValidation, setTextValidation] = useState("");
  const [bodyValidation, setBodyValidation] = useState("");
  const [fileValidation, setFileValidation] = useState("");

  const nav = useNavigate();
  const location = useLocation();
  const editPostId = location.state?.id || null;

  useEffect(() => {
    if (!editPostId) return;

    const Posts = JSON.parse(localStorage.getItem("postData")) || [];
    const postToEdit = Posts.find((p) => p.id === editPostId);

    if (!postToEdit) return;

    setText(postToEdit.title || ""); 
    setBody(postToEdit.body || "");
    setFile(postToEdit.image || "");
  }, [editPostId]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(selectedFile.type)) {
      setFileValidation("* Only JPG, JPEG, PNG images allowed");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFile(reader.result);
      setFileValidation("");
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTextValidation("");
    setBodyValidation("");
    setFileValidation("");

    let isValid = true;

    if (!text.trim()) {
      setTextValidation("* Title is required");
      isValid = false;
    }
    if (!body.trim()) {
      setBodyValidation("* Body is required");
      isValid = false;
    }
    if (!file) {
      setFileValidation("* Image is required");
      isValid = false;
    }

    if (!isValid) return;

    const existingData = JSON.parse(localStorage.getItem("postData")) || [];

    const postDataObj = {
      title: text, 
      body: body,  
      image: file  
    };

    if (editPostId) {
      const updatedData = existingData.map((post) =>
        post.id === editPostId
          ? { ...post, ...postDataObj } 
          : post
      );

      localStorage.setItem("postData", JSON.stringify(updatedData));
      alert("Post Updated Successfully");
    } else {
      localStorage.setItem(
        "postData",
        JSON.stringify([
          ...existingData,
          { id: uuidv4(), ...postDataObj },
        ])
      );
      alert("Post Added Successfully");
    }

    nav("/");
  };

  return (
    <div className="main-post">
      <h1>{editPostId ? "Edit Post" : "Let's Create New Post"}</h1>

      <form className="sub" onSubmit={handleSubmit}>
        <div className="sub-post">
          <input
            type="text"
            placeholder="Enter Title"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {textValidation && <p className="error">{textValidation}</p>}

          <textarea
            placeholder="Enter Body"
            rows={5}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          {bodyValidation && <p className="error">{bodyValidation}</p>}

          <input
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            onChange={handleFileChange}
          />
          {fileValidation && <p className="error">{fileValidation}</p>}

          {file && (
            <img
              src={file}
              alt="preview"
              style={{
                width: "100%",
                maxWidth: "200px",
                marginTop: "10px",
                borderRadius: "10px",
                display: "block",
                marginLeft: "auto",
                marginRight: "auto"
              }}
            />
          )}

          <button type="submit">
            {editPostId ? "Update Post" : "Add Post"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePostForm;