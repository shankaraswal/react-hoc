import React, { Component } from 'react';
import Family from '../HocComponent';

// Member details for Nikku (Kid)
const memberDetails = {
    type: 'kid',
    myage: '6years',
    rashi: 'mashe'
};

/**
 * Nikku family member component - represents a kid
 * Enhanced by the Family HOC with age management and modal functionality
 */
class NikkuHoc extends Component {
    render() {
        const { mydetail, age, incrementAge } = this.props;
        const details = { ...mydetail };

        return (
            <div className="family-member">
                <h2>My name is Nikku and my age is {age}</h2>
                <button
                    onClick={incrementAge}
                    className="btn btn-primary"
                    type="button"
                    aria-label={`Increment Nikku's age, currently ${age}`}
                >
                    Fire Nikku: {age}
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
NikkuHoc.displayName = 'NikkuHoc';

export default Family(NikkuHoc, memberDetails);