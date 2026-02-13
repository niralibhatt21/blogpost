import React from "react";
import "./Conformationmodel.css";

const ConformationModel = ({
  title,
  description,
  onConfirm,
  onClose,
  confirmBtnText,
}) => {
  return (
    // 1. Black Background (Backdrop)
    <div className="modal-backdrop" onClick={onClose}>
      
      <div className="modal" >
        
        <h2>{title}</h2>
        <p>{description}</p>

        <div className="modal-actions">
          <button className="btn btn-cancel" onClick={onClose}>
            Cancel
          </button>

          <button className="btn btn-delete" onClick={onConfirm}>
            {confirmBtnText}
          </button>
        </div>

      </div>
      
    </div>
  );
};

export default ConformationModel;