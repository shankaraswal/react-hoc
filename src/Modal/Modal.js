import React, { Component } from "react";
import "./Modal.css";

/**
 * Reusable Modal component with show/hide functionality
 * Displays family member information in a modal dialog
 */
class Modal extends Component {
  render() {
    const { show, close, mydetail, age, incrementAge } = this.props;
    const details = { ...mydetail };

    return (
      <div>
        <div
          className="modal-wrapper"
          style={{
            transform: show ? "translateY(0vh)" : "translateY(-100vh)",
            opacity: show ? "1" : "0"
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-header"
          aria-describedby="modal-body"
        >
          <div className="modal-header" id="modal-header">
            <h2>Family Member Details</h2>
            <button
              className="close-modal-btn"
              onClick={close}
              type="button"
              aria-label="Close modal"
            >
              ×
            </button>
          </div>

          <div className="modal-body" id="modal-body">
            <div className="family-member-modal">
              <h3>Age: {age}</h3>
              <button
                onClick={incrementAge}
                className="btn btn-primary"
                type="button"
                aria-label={`Increment age, currently ${age}`}
              >
                Increment Age: {age}
              </button>

              {/* Member details */}
              <div className="member-details">
                <p><strong>Type:</strong> {details.type}</p>
                <p><strong>Age Category:</strong> {details.myage}</p>
                <p><strong>Rashi:</strong> {details.rashi}</p>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <p>Family Member Management System</p>
          </div>
        </div>
      </div>
    );
  }
}

export default Modal;
