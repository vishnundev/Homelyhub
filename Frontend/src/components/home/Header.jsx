import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../store/User/user-action";
import Search from "./Search";
import FilterModal from "./FilterModal";
import "../../css/Home.css";

const Header = () => {
  const [isFilterModalOpen, setFilterModalOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get user state from Redux store
  const { isAuthenticated, user } = useSelector((state) => state.user);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  return (
    <>
      <header className="header">
        <Link to="/" className="text-decoration-none">
          <h1 className="web_logo">HomelyHub</h1>
        </Link>

        <div className="search_filter">
          <Search />
          <span
            className="material-symbols-outlined filter"
            onClick={() => setFilterModalOpen(true)}
          >
            tune
          </span>
        </div>

        <div className="dropdown">
          <button
            className="btn btn-secondary dropdown-toggle"
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span className="material-symbols-outlined">menu</span>
            {isAuthenticated && user ? (
              <img src={user.avatar.url} alt="User Avatar" className="rounded-circle" style={{width: '30px', marginLeft: '10px'}} />
            ) : (
              <span className="material-symbols-outlined">account_circle</span>
            )}
          </button>
          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
            {isAuthenticated ? (
              <>
                <li><Link className="dropdown-item" to="/user/profile">Profile</Link></li>
                <li><Link className="dropdown-item" to="/user/my-bookings">My Bookings</Link></li>
                <li><Link className="dropdown-item" to="/user/my-accomodation">My Accommodations</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li><Link className="dropdown-item" to="/login">Login</Link></li>
                <li><Link className="dropdown-item" to="/signup">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>
      </header>
      <FilterModal
        show={isFilterModalOpen}
        onClose={() => setFilterModalOpen(false)}
      />
    </>
  );
};

export default Header;