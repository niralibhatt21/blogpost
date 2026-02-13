import "./ExplorePosts.css";
import { useEffect, useState, useContext } from "react";
import { IoSearchSharp } from "react-icons/io5";
import Pagination from "./Pagination";
import { toast } from "react-toastify";
import ConformationModel from "./ConformationModel"; 
import ModeContext from "../context/modeContext";

const ExplorePosts = () => {
  const ctx = useContext(ModeContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postId, setPostId] = useState(null);

  const [search, setSerach] = useState("");
  const [filteredPosts, setFilteredPosts] = useState([]);

  const [currentPage, setcurrentPage] = useState(1);
  const [postPerPage, setpostPerPage] = useState(6);

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  const [showConfirm, setShowConfirm] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);

  const handlePostPerPageChange = (value) => {
    setpostPerPage(value);
    setcurrentPage(1);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSerach(value);
    setcurrentPage(1);

    const result = posts.filter(
      (item) =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.body.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredPosts(result);
  };

  const validate = () => {
    let newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!body.trim()) newErrors.body = "Body is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const url = postId
        ? `https://696e0697d7bacd2dd71574a3.mockapi.io/exploreData/List/${postId}`
        : "https://696e0697d7bacd2dd71574a3.mockapi.io/exploreData/List";

      const method = postId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          body: body,
          image: postId ? undefined : `https://picsum.photos/seed/${Math.floor(Math.random() * 100)}/300/200`,
        }),
      });

      if (!response.ok) {
        toast.error("Failed to add post");
        setLoading(false);
        return;
      }

      const savedPost = await response.json();

      if (postId) {
        const updatedPosts = posts.map((p) => (p.id === postId ? savedPost : p));
        setPosts(updatedPosts);
        setFilteredPosts(updatedPosts);
        toast.success("Post Updated Successfully");
      } else {
        setPosts((prev) => [savedPost, ...prev]);
        setFilteredPosts((prev) => [savedPost, ...prev]);
        toast.success("Post Created Successfully");
      }

      setTitle("");
      setBody("");
      setErrors({});
      setPostId(null);
      setShowForm(false);
      setcurrentPage(1);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://696e0697d7bacd2dd71574a3.mockapi.io/exploreData/List",
        { method: "GET" }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      const reverseData = [...data].reverse();

      setPosts(reverseData);
      setFilteredPosts(reverseData);
    } catch (error) {
      console.error("GET API Error:", error.message);
      toast.error("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const postDataGetById = async (id) => {
    try {
      setLoading(true);
      setPostId(id);

      const response = await fetch(
        `https://696e0697d7bacd2dd71574a3.mockapi.io/exploreData/List/${id}`,
        { method: "GET" }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch post details");
      }

      const data = await response.json();

      setTitle(data.title || "");
      setBody(data.body || "");

      setShowForm(true);
    } catch (error) {
      console.error("GET BY ID Error:", error.message);
      toast.error("Could not load post for editing");
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (id) => {
    setPostToDelete(id);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!postToDelete) return;

    try {
      setLoading(true);
      const response = await fetch(
        `https://696e0697d7bacd2dd71574a3.mockapi.io/exploreData/List/${postToDelete}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        const remainingPosts = posts.filter((post) => post.id !== postToDelete);
        setPosts(remainingPosts);
        setFilteredPosts(remainingPosts);
        toast.success("Post deleted successfully");
      } else {
        toast.error("Failed to delete post");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete post");
    } finally {
      setLoading(false);
      setShowConfirm(false);
      setPostToDelete(null);
    }
  };

  const startIndex = (currentPage - 1) * postPerPage;
  const totalPages = Math.ceil(filteredPosts.length / postPerPage);

  const handlePrev = () => {
    if (currentPage > 1) {
      setcurrentPage((p) => p - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setcurrentPage((p) => p + 1);
    }
  };

  return (
    <div className={`explore-container ${ctx.mode === 'dark' ? 'explore-dark' : 'explore-light'}`}>
      <div className="explore-header">
        <h2>Explore Posts</h2>

        <div className="search-box">
          <IoSearchSharp />
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="create-section">
        <button
          className="create-btn"
          onClick={() => {
            setShowForm(true);
            setPostId(null);
            setTitle("");
            setBody("");
          }}
        >
          Create Post
        </button>
      </div>

      {showForm && (
        <div className="create-post-card">
          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <p className="error-text">{errors.title}</p>}

          <textarea
            placeholder="Enter Body"
            rows="4"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          {errors.body && <p className="error-text">{errors.body}</p>}

          <div className="btn-group">
            <button
              className="cancel-btn"
              onClick={() => {
                setTitle("");
                setBody("");
                setErrors({});
                setPostId(null);
                setShowForm(false);
              }}
            >
              Cancel
            </button>

            <button className="submit-btn" onClick={handleSubmit}>
              {postId ? "Update" : "Submit"}
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <h2 style={{ textAlign: "center", padding: "50px" }}>Loading...</h2>
      ) : (
        <div className="post-grid">
          {filteredPosts
            .slice(startIndex, startIndex + postPerPage)
            .map((post) => (
              <div className="post-card" key={post.id}>
                <img
                  src={post.image || `https://picsum.photos/seed/${post.id}/300/200`}
                  alt={post.title}
                />
                <div className="post-content">
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>

                <div className="card-actions">
                    <button className="edit-btn" onClick={() => postDataGetById(post.id)}>
                    Edit
                    </button>
                    <button className="delete-btn" onClick={() => openDeleteModal(post.id)}>
                    Delete
                    </button>
                </div>
              </div>
            ))}
        </div>
      )}

      {showConfirm && (
        <ConformationModel
          title="Delete Post?"
          description="Are you sure you want to delete this post? This action cannot be undone."
          onClose={() => {
            setShowConfirm(false);
            setPostToDelete(null);
          }}
          onConfirm={handleConfirmDelete}
          confirmBtnText="Delete"
        />
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
        handlePostPerPageChange={handlePostPerPageChange}
        postPerPage={postPerPage}
      />
    </div>
  );
};

export default ExplorePosts;