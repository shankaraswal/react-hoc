import React, { Component } from "react";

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
                <h4 className="text-white text-left">
                  <i className="fas fa-info-circle mr-2"></i>
                  About React Features Demo
                </h4>
                <p className="text-light text-left">
                  This application showcases Higher-Order Component patterns
                  and modal functionality. Explore advanced React concepts through
                  our family member management interface with shared functionality
                  and individual characteristics. Each component demonstrates the
                  power of HOC patterns in modern React development.
                </p>
              </div>
              <div className="col-sm-4 offset-md-1 py-4">
                <h4 className="text-white text-left">
                  <i className="fas fa-link mr-2"></i>
                  Quick Links
                </h4>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <a
                      href="#twitter"
                      className="text-light d-flex align-items-center"
                      aria-label="Follow on Twitter"
                    >
                      <i className="fab fa-twitter mr-2"></i>
                      Follow on Twitter
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#facebook"
                      className="text-light d-flex align-items-center"
                      aria-label="Like on Facebook"
                    >
                      <i className="fab fa-facebook mr-2"></i>
                      Like on Facebook
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="mailto:contact@example.com"
                      className="text-light d-flex align-items-center"
                      aria-label="Send email"
                    >
                      <i className="fas fa-envelope mr-2"></i>
                      Email Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#github"
                      className="text-light d-flex align-items-center"
                      aria-label="View on GitHub"
                    >
                      <i className="fab fa-github mr-2"></i>
                      View Source
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar navbar-dark bg-primary">
          <div className="container d-flex justify-content-between">
            <a
              href="#home"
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
            </a>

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