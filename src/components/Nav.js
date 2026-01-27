import React, { Component } from "react";
import { NavLink } from "react-router-dom";

/**
 * Main Navigation component with routing links and search functionality
 * Provides navigation between different family member pages
 */
export default class Nav extends Component {
  constructor(props) {
    super(props);
    this.state = {
      searchTerm: ''
    };
  }

  /**
   * Handles search input changes
   */
  handleSearchChange = (event) => {
    this.setState({ searchTerm: event.target.value });
  }

  /**
   * Handles search form submission
   */
  handleSearchSubmit = (event) => {
    event.preventDefault();
    // TODO: Implement search functionality
    console.log('Search term:', this.state.searchTerm);
  }

  render() {
    return (
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink
                to="/shan"
                className="nav-link"
                activeClassName="active"
                aria-label="Navigate to Shankar's page"
              >
                Shankar (Adult)
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/kuk"
                className="nav-link"
                activeClassName="active"
                aria-label="Navigate to Kuku's page"
              >
                Kuku (Infant)
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/nik"
                className="nav-link"
                activeClassName="active"
                aria-label="Navigate to Nikku's page"
              >
                Nikku (Kid)
              </NavLink>
            </li>
          </ul>
        </div>

        <form
          className="form-inline my-2 my-lg-0"
          onSubmit={this.handleSearchSubmit}
        >
          <label htmlFor="search-input" className="sr-only">
            Search family members
          </label>
          <input
            id="search-input"
            className="form-control mr-sm-2"
            type="search"
            placeholder="Search family members"
            aria-label="Search family members"
            value={this.state.searchTerm}
            onChange={this.handleSearchChange}
          />

          <button
            className="btn btn-outline-success my-2 my-sm-0"
            type="submit"
            aria-label="Submit search"
          >
            Search
          </button>
        </form>
      </nav>
    );
  }
}
