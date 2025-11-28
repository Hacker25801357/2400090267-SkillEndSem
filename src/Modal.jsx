import React from "react";
import "./gallery.css";

const Modal = ({ image, onClose }) => {
  return (
    <div className="modal" onClick={onClose}>
      <span className="close-btn">&times;</span>
      <img
        src={image}
        alt="Preview"
        className="modal-img"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default Modal;
