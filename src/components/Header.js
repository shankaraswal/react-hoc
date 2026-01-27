import React, { Component } from "react";
import { NavLink } from "react-router-dom";

/**
 * Application Header component with branding and navigation toggle
 * Includes responsive design and accessibility features
 */
export class Header extends Component {
  render() {
    return (
      <header>
        <div className="bg-dark collapse show" id="navbarHeader">
          <div className="container">
            <div className="row">
              <div className="col-sm-8 col-md-7 py-4">
                <h4 className="text-white">
                  <i className="fas fa-info-circle mr-2"></i>
                  About React Features Demo
                </h4>
                <p className="text-light">
                  This application showcases Higher-Order Component patterns
                  and modal functionality. Explore advanced React concepts through
                  our family member management interface with shared functionality
                  and individual characteristics. Each component demonstrates the
                  power of HOC patterns in modern React development.
                </p>
              </div>
              <div className="col-sm-4 offset-md-1 py-4">
                <h4 className="text-white">
                  <i className="fas fa-link mr-2"></i>
                  Quick Links
                </h4>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <NavLink
                      to="/parent"
                      className="text-light d-flex align-items-center"
                      aria-label="Go to Parent page"
                    >
                      <i className="fas fa-user-tie mr-2"></i>
                      Parent Profile
                    </NavLink>
                  </li>
                  <li className="mb-2">
                    <NavLink
                      to="/childa"
                      className="text-light d-flex align-items-center"
                      aria-label="Go to ChildA page"
                    >
                      <i className="fas fa-baby mr-2"></i>
                      ChildA Profile
                    </NavLink>
                  </li>
                  <li className="mb-2">
                    <NavLink
                      to="/childb"
                      className="text-light d-flex align-items-center"
                      aria-label="Go to ChildB page"
                    >
                      <i className="fas fa-child mr-2"></i>
                      ChildB Profile
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/"
                      className="text-light d-flex align-items-center"
                      aria-label="Go to Home page"
                    >
                      <i className="fas fa-home mr-2"></i>
                      Home
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar navbar-dark bg-primary">
          <div className="container d-flex justify-content-between">
            <NavLink
              to="/"
              className="navbar-brand d-flex align-items-center"
              aria-label="React Features Demo Home"
            >
              <div className="brand-icon mr-3">
                <i className="fab fa-react fa-2x text-light"></i>
              </div>
              <div>
                <strong className="h4 mb-0 text-white">React Features</strong>
                <br />
                <small className="text-light">HOC Demo</small>
              </div>
            </NavLink>

            <button
              className="navbar-toggler border-0"
              type="button"
              data-toggle="collapse"
              data-target="#navbarHeader"
              aria-controls="navbarHeader"
              aria-expanded="true"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;