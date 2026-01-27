import React, { Component } from 'react';
import Family from '../HocComponent';

// Member details for Parent (Adult)
const memberDetails = {
    type: 'adult',
    myage: '38years',
    rashi: 'kumbh'
};

/**
 * Parent family member component - represents an adult
 * Enhanced by the Family HOC with age management and modal functionality
 */
class ParentHoc extends Component {
    render() {
        const { mydetail, age, incrementAge } = this.props;
        const details = { ...mydetail };

        return (
            <div className="family-member">
                <div className="container mt-4">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="card">
                                <div className="card-header text-center">
                                    <h1 className="card-title mb-1">
                                        <i className="fas fa-user-tie mr-2"></i>
                                        Parent Profile
                                    </h1>
                                    <small className="text-light">Adult Family Member</small>
                                </div>
                                <div className="card-body text-center">
                                    <div className="profile-section mb-4">
                                        <div className="profile-avatar mb-3">
                                            <div className="avatar-circle bg-primary text-white d-inline-flex align-items-center justify-content-center">
                                                <i className="fas fa-user fa-2x"></i>
                                            </div>
                                        </div>
                                        <h2 className="text-dark">My name is Parent</h2>
                                        <h3 className="text-muted">Current Age: <span className="badge badge-primary badge-lg">{age}</span></h3>
                                    </div>

                                    <div className="action-section mb-4">
                                        <button
                                            onClick={incrementAge}
                                            className="btn btn-primary btn-lg px-4"
                                            type="button"
                                            aria-label={`Increment Parent's age, currently ${age}`}
                                        >
                                            <i className="fas fa-plus-circle mr-2"></i>
                                            Increment Age: {age}
                                        </button>
                                    </div>

                                    {/* Member details */}
                                    <div className="member-details">
                                        <div className="row">
                                            <div className="col-md-4">
                                                <div className="detail-card p-3 mb-2 rounded">
                                                    <i className="fas fa-tag text-primary mb-2"></i>
                                                    <br />
                                                    <strong>Type:</strong>
                                                    <br />
                                                    <span className="text-dark text-capitalize">{details.type}</span>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="detail-card p-3 mb-2 rounded">
                                                    <i className="fas fa-birthday-cake text-primary mb-2"></i>
                                                    <br />
                                                    <strong>Age Category:</strong>
                                                    <br />
                                                    <span className="text-dark">{details.myage}</span>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="detail-card p-3 mb-2 rounded">
                                                    <i className="fas fa-star text-primary mb-2"></i>
                                                    <br />
                                                    <strong>Rashi:</strong>
                                                    <br />
                                                    <span className="text-dark text-capitalize">{details.rashi}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer text-center">
                                    <small className="text-muted">Enhanced by Family HOC Pattern</small>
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
ParentHoc.displayName = 'ParentHoc';

export default Family(ParentHoc, memberDetails);