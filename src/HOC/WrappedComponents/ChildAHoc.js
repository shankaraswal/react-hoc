import React, { Component } from "react";
import Family from "../HocComponent";

// Member details for ChildA (Infant)
const memberDetails = {
  type: "infant",
  myage: "2months",
  rashi: "vrishik"
};

/**
 * ChildA family member component - represents an infant
 * Enhanced by the Family HOC with age management and modal functionality
 */
class ChildAHoc extends Component {
  render() {
    const { mydetail, age, incrementAge } = this.props;
    const details = { ...mydetail };

    return (
      <div className="family-member">
        <section className="jumbotron text-center">
          <div className="container">
            <h1 className="jumbotron-heading">Album Example</h1>
            <h2>My name is ChildA and my age is {age}</h2>

            <button
              onClick={incrementAge}
              className="btn btn-primary my-2"
              type="button"
              aria-label={`Increment ChildA's age, currently ${age}`}
            >
              Fire ChildA: {age}
            </button>

            {/* Member details */}
            <div className="member-details">
              <p><strong>Type:</strong> {details.type}</p>
              <p><strong>Age:</strong> {details.myage}</p>
              <p><strong>Rashi:</strong> {details.rashi}</p>
            </div>

            <p className="lead text-muted">
              Something short and leading about the collection below—its
              contents, the creator, etc. Make it short and sweet, but not too
              short so folks don't simply skip over it entirely.
            </p>
          </div>
        </section>
      </div>
    );
  }
}

// Set display name for debugging
ChildAHoc.displayName = 'ChildAHoc';

export default Family(ChildAHoc, memberDetails);