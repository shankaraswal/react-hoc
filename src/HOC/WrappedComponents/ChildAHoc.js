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
        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="jumbotron bg-gradient-info text-white shadow-lg">
                <div className="container text-center">
                  <div className="row align-items-center">
                    <div className="col-md-3">
                      <div className="profile-avatar mb-3">
                        <div className="avatar-circle bg-white text-info d-inline-flex align-items-center justify-content-center">
                          <i className="fas fa-baby fa-4x"></i>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-9">
                      <h1 className="display-4 font-weight-bold">
                        <i className="fas fa-heart mr-3"></i>
                        ChildA's World
                      </h1>
                      <p className="lead mb-4">
                        Welcome to the adorable world of our youngest family member!
                      </p>
                      <hr className="my-4 bg-white" />

                      <div className="profile-info mb-4">
                        <h2 className="h3 mb-3">My name is ChildA</h2>
                        <h3 className="h4 mb-4">
                          Current Age:
                          <span className="badge badge-light badge-lg ml-2 text-info">{age}</span>
                        </h3>
                      </div>

                      <div className="action-section mb-4">
                        <button
                          onClick={incrementAge}
                          className="btn btn-light btn-lg px-5 text-info font-weight-bold"
                          type="button"
                          aria-label={`Increment ChildA's age, currently ${age}`}
                        >
                          <i className="fas fa-plus-circle mr-2"></i>
                          Grow Up: {age}
                        </button>
                      </div>

                      {/* Member details */}
                      <div className="member-details">
                        <div className="row text-center">
                          <div className="col-md-4">
                            <div className="detail-card bg-white text-info p-3 rounded shadow-sm mb-2">
                              <i className="fas fa-baby-carriage fa-2x mb-2"></i>
                              <br />
                              <strong>Type:</strong>
                              <br />
                              <span className="text-capitalize font-weight-bold">{details.type}</span>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="detail-card bg-white text-info p-3 rounded shadow-sm mb-2">
                              <i className="fas fa-calendar-alt fa-2x mb-2"></i>
                              <br />
                              <strong>Age Category:</strong>
                              <br />
                              <span className="font-weight-bold">{details.myage}</span>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="detail-card bg-white text-info p-3 rounded shadow-sm mb-2">
                              <i className="fas fa-star fa-2x mb-2"></i>
                              <br />
                              <strong>Rashi:</strong>
                              <br />
                              <span className="text-capitalize font-weight-bold">{details.rashi}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="lead mt-4">
                        <i className="fas fa-quote-left mr-2"></i>
                        Every day brings new discoveries and endless joy.
                        Watch me grow and learn in this beautiful journey of life!
                        <i className="fas fa-quote-right ml-2"></i>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-3">
                <small className="text-muted">
                  <i className="fas fa-magic mr-1"></i>
                  Enhanced by Family HOC Pattern
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

// Set display name for debugging
ChildAHoc.displayName = 'ChildAHoc';

export default Family(ChildAHoc, memberDetails);