import { useEffect, useState, useContext } from "react";
import Navbar from "../Components/Navbar";
import Card from "../Components/Card";
import ConformationModel from "../Components/ConformationModel"; 
import { useNavigate } from "react-router-dom";
import ExplorePosts from "../Components/ExplorePosts"; 
import { FaAngleDoubleUp } from "react-icons/fa";
import ModeContext from "../context/modeContext";

function Home() {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null); 
  
  const ctx = useContext(ModeContext);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("postData")) || [];
    setPosts(storedPosts);
  }, []);

  const scrollToSection=(id)=>{
    const element = document.getElementById(id);
    if (element){
      element.scrollIntoView({ behavior: 'smooth'});
    }
  };

  const openDeleteModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const confirmDelete = () => {
    const updatePostData = posts.filter((_, i) => i !== selectedIndex);
    setPosts(updatePostData);
    localStorage.setItem("postData", JSON.stringify(updatePostData));
    setShowModal(false);
  };

  const handleEdit = (id) => {
    navigate("/new-post", { state: { id } });
  };

  const handleReadMore = (id) => {
    navigate(`/post/${id}`); 
  };

  return (
    <div className={ctx.mode === 'dark' ? 'nav-dark' : 'nav-light'} style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      <div id="top"></div>
      
      <h1 style={{textAlign: 'center'}}>Home Page ⛪</h1>

      <div className="cardDataList">
        {posts.length === 0 ? (
          <p style={{textAlign: 'center', width: '100%'}}>No data found</p>
        ) : (
          posts.map((post, index) => (
            <Card
              key={post.id} 
              image={post.image || post.formData?.file} 
              title={post.title || post.formData?.text}
              desc={post.body || post.formData?.body}
              onEdit={() => handleEdit(post.id)}
              onDelete={() => openDeleteModal(index)}
              onRedirect={() => handleReadMore(post.id)}
            />
          ))
        )}
      </div>

      <ExplorePosts /> 

      {showModal && (
        <ConformationModel
          title="Delete Post?"
          description="Are you sure you want to delete this post? This action cannot be undone"
          onConfirm={confirmDelete}
          onClose={() => setShowModal(false)}
          confirmBtnText="Delete"
        />
      )}
      
      <FaAngleDoubleUp className="scroll" onClick={()=> {scrollToSection('top')}}/>
    </div>
  );
}

export default Home;