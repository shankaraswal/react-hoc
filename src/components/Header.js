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
                <h4 className="text-white">About</h4>
                <p className="text-muted">
                  React Features Demo showcases Higher-Order Component patterns
                  and modal functionality. This application demonstrates advanced
                  React concepts through a family member management interface
                  with shared functionality and individual characteristics.
                </p>
              </div>
              <div className="col-sm-4 offset-md-1 py-4">
                <h4 className="text-white">Contact</h4>
                <ul className="list-unstyled">
                  <li>
                    <a
                      href="#twitter"
                      className="text-white"
                      aria-label="Follow on Twitter"
                    >
                      Follow on Twitter
                    </a>
                  </li>
                  <li>
                    <a
                      href="#facebook"
                      className="text-white"
                      aria-label="Like on Facebook"
                    >
                      Like on Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:contact@example.com"
                      className="text-white"
                      aria-label="Send email"
                    >
                      Email me
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar navbar-dark bg-dark box-shadow">
          <div className="container d-flex justify-content-between">
            <a
              href="#home"
              className="navbar-brand d-flex align-items-center"
              aria-label="React Features Demo Home"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2"
                aria-hidden="true"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <strong>React Features</strong>
            </a>

            <button
              className="navbar-toggler"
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
