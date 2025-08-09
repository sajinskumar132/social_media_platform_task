import React from "react";
import Modal from "react-modal";
import { FaTimes } from "react-icons/fa";
Modal.setAppElement("#root"); // Required for accessibility

function CustomModal({ isOpen, onClose, title, children, width = "400px" }) {
  const customStyles = {
    content: {
      width: width,
      maxWidth: "90%",
      maxHeight: "90vh", // ensures modal never exceeds viewport height
      margin: "auto",
      padding: "20px",
      borderRadius: "10px",
      background: "#fff",
      boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
      border: "none",
      overflowY: "auto", // scroll if content is too tall
      position: "relative", // so we can position close button
    },
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      zIndex: 1000,
    },
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} style={customStyles}>
      {/* Close button in top-right */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
        }}
        aria-label="Close Modal"
      >
        <FaTimes />
      </div>

      {/* Title */}
      {title && (
        <h2 style={{ marginBottom: "15px", paddingRight: "25px" }}>
          {title}
        </h2>
      )}

      {/* Content */}
      <div>{children}</div>
    </Modal>
  );
}

export default CustomModal;
