import React, { Component } from 'react';
import Family from '../HocComponent';

// Member details for ChildB (Kid)
const memberDetails = {
    type: 'kid',
    myage: '6years',
    rashi: 'mashe'
};

/**
 * ChildB family member component - represents a kid
 * Enhanced by the Family HOC with age management and modal functionality
 */
class ChildBHoc extends Component {
    render() {
        const { mydetail, age, incrementAge } = this.props;
        const details = { ...mydetail };

        return (
            <div className="family-member">
                <div className="container mt-4">
                    <div className="row justify-content-center">
                        <div className="col-md-9">
                            <div className="card border-0 shadow-lg">
                                <div className="card-header bg-success text-white text-center py-4">
                                    <div className="row align-items-center">
                                        <div className="col-md-3">
                                            <div className="profile-avatar">
                                                <div className="avatar-circle bg-white text-success d-inline-flex align-items-center justify-content-center">
                                                    <i className="fas fa-child fa-3x"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-9">
                                            <h1 className="card-title mb-2">
                                                <i className="fas fa-gamepad mr-2"></i>
                                                ChildB's Adventure Zone
                                            </h1>
                                            <p className="mb-0 lead">The Energetic Kid of the Family</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-body bg-light">
                                    <div className="text-center mb-4">
                                        <div className="profile-section p-4 bg-white rounded shadow-sm">
                                            <h2 className="text-success mb-3">
                                                <i className="fas fa-smile mr-2"></i>
                                                My name is ChildB
                                            </h2>
                                            <h3 className="text-muted mb-4">
                                                Current Age:
                                                <span className="badge badge-success badge-lg ml-2">{age}</span>
                                            </h3>

                                            <div className="action-section">
                                                <button
                                                    onClick={incrementAge}
                                                    className="btn btn-success btn-lg px-4 shadow"
                                                    type="button"
                                                    aria-label={`Increment ChildB's age, currently ${age}`}
                                                >
                                                    <i className="fas fa-rocket mr-2"></i>
                                                    Level Up: {age}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Member details */}
                                    <div className="member-details">
                                        <h4 className="text-center mb-4 text-success">
                                            <i className="fas fa-info-circle mr-2"></i>
                                            Profile Details
                                        </h4>
                                        <div className="row">
                                            <div className="col-md-4">
                                                <div className="detail-card text-center p-4 bg-white rounded shadow-sm mb-3">
                                                    <div className="icon-wrapper mb-3">
                                                        <i className="fas fa-user-tag fa-2x text-success"></i>
                                                    </div>
                                                    <strong className="d-block text-success">Type</strong>
                                                    <span className="text-capitalize h5 text-dark">{details.type}</span>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="detail-card text-center p-4 bg-white rounded shadow-sm mb-3">
                                                    <div className="icon-wrapper mb-3">
                                                        <i className="fas fa-birthday-cake fa-2x text-success"></i>
                                                    </div>
                                                    <strong className="d-block text-success">Age Category</strong>
                                                    <span className="h5 text-dark">{details.myage}</span>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="detail-card text-center p-4 bg-white rounded shadow-sm mb-3">
                                                    <div className="icon-wrapper mb-3">
                                                        <i className="fas fa-star fa-2x text-success"></i>
                                                    </div>
                                                    <strong className="d-block text-success">Rashi</strong>
                                                    <span className="text-capitalize h5 text-dark">{details.rashi}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="fun-section mt-4 p-4 bg-white rounded shadow-sm text-center">
                                        <h5 className="text-success mb-3">
                                            <i className="fas fa-heart mr-2"></i>
                                            Fun Facts
                                        </h5>
                                        <p className="text-muted mb-0">
                                            <i className="fas fa-quote-left mr-2"></i>
                                            I love playing games, learning new things, and exploring the world around me!
                                            Every day is a new adventure waiting to happen!
                                            <i className="fas fa-quote-right ml-2"></i>
                                        </p>
                                    </div>
                                </div>

                                <div className="card-footer text-center bg-success text-white">
                                    <small>
                                        <i className="fas fa-magic mr-1"></i>
                                        Powered by Family HOC Pattern
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

// Set display name for debugging
ChildBHoc.displayName = 'ChildBHoc';

export default Family(ChildBHoc, memberDetails);