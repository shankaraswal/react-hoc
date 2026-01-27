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
                <h2>My name is Parent and my age is {age}</h2>
                <button
                    onClick={incrementAge}
                    className="btn btn-primary"
                    type="button"
                    aria-label={`Increment Parent's age, currently ${age}`}
                >
                    Fire Parent: {age}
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
ParentHoc.displayName = 'ParentHoc';

export default Family(ParentHoc, memberDetails);