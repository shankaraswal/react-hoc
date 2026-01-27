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
                <h2>My name is ChildB and my age is {age}</h2>
                <button
                    onClick={incrementAge}
                    className="btn btn-primary"
                    type="button"
                    aria-label={`Increment ChildB's age, currently ${age}`}
                >
                    Fire ChildB: {age}
                </button>

                {/* Member details */}
                <div className="member-details">
                    <p><strong>Type:</strong> {details.type}</p>
                    <p><strong>Age:</strong> {details.myage}</p>
                    <p><strong>Rashi:</strong> {details.rashi}</p>
                </div>
            </div>
        );
    }
}

// Set display name for debugging
ChildBHoc.displayName = 'ChildBHoc';

export default Family(ChildBHoc, memberDetails);