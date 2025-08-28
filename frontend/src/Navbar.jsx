import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ postCount }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light container">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">MERN</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">Create</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/all-post">All Posts</Link>
            </li>
          </ul>
          <span className="navbar-text fw-bold">
            Total Posts: {postCount}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
