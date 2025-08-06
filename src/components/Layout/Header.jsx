import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to='/'>
            A\N\A\S\
          </NavLink>
          <button className="navbar-toggler" type="button"
           data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false"
             aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to='/'>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to='/trad'>FetchOld</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to='/rq'>FetchRQ</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to='/infiniteScroll'>InfiniteScroll</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
