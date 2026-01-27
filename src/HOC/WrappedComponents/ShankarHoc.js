import React, { Component } from 'react';
import Family from '../HocComponent';

// Member details for Shankar (Adult)
const memberDetails = {
    type: 'adult',
    myage: '38years',
    rashi: 'kumbh'
};

/**
 * Shankar family member component - represents an adult
 * Enhanced by the Family HOC with age management and modal functionality
 */
class ShankarHoc extends Component {
    render() {
        const { mydetail, age, incrementAge } = this.props;
        const details = { ...mydetail };

        return (
            <div className="family-member">
                <h2>My name is Shankar and my age is {age}</h2>
                <button
                    onClick={incrementAge}
                    className="btn btn-primary"
                    type="button"
                    aria-label={`Increment Shankar's age, currently ${age}`}
                >
                    Fire Shankar: {age}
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
ShankarHoc.displayName = 'ShankarHoc';

export default Family(ShankarHoc, memberDetails);