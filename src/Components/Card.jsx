import React, { useContext } from 'react';
import ModeContext from '../context/modeContext';
import "./Card.css";

const Card = (props) => {
    const ctx = useContext(ModeContext);
    const loggedInData = JSON.parse(localStorage.getItem("loginData")); 
    
    const description = props.desc || props.body || ""; 

    return (
        <div className={`card ${ctx.mode === 'dark' ? 'card-dark' : 'card-light'}`}>
            <div className="card-image-container" onClick={props.onRedirect}>
                <img 
                    src={props.image ? props.image : `https://picsum.photos/id/${props.id}/500/300`} 
                    alt={props.title} 
                    className="card-img"
                />
            </div>

            <div className="card-content">
                <h1 onClick={props.onRedirect}>{props.title}</h1>
                <p>
                    {description.length > 100 
                        ? description.substring(0, 100) + "..." 
                        : description || "No description available"}
                </p>
            </div>

            {(loggedInData?.role === "admin" || loggedInData?.role === "Admin") && (
                <div className="card-btn-container">
                    <button className="btn-edt" onClick={props.onEdit}>Edit</button>
                    <button className="btn-dlt" onClick={props.onDelete}>Delete</button>
                </div>
            )}
        </div>
    );
};

export default Card;