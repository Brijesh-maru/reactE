import React from "react";
// import { FaHeart, FiHeart, FaUser, FaShoppingBag } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { Dropdown, Button } from "react-bootstrap";
import { FaGift } from "react-icons/fa";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div>
      {/* 1st navbar start */}
      <div className="navbar1 fixed-top" id="navbarnav">
        <div className="header-wrapper border-bottom ">
          <div className="custom-container">
            <div className="row align-items-center">
              {/* Logo */}
              <div className="col-md-3 d-flex flex-column align-items-start">
                <div className="logo-text fs-3 fw-bold">
                  <span className="logo-up">Up</span>
                  <span className="logo-basket">basket.</span>
                </div>
                <div className="logo-tagline">Our Online Grocery Store</div>
              </div>

              {/* Search Bar */}
              <div className="col-md-6 my-3 my-md-0">
                <div className="input-group search-bar">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search"
                  />
                  <button className="btn btn-search" type="button">
                    Search
                  </button>
                </div>
              </div>

              {/* Icons */}
              <div className="col-md-3 d-flex justify-content-end align-items-center gap-4">
                <div className="position-relative text-center">
                  {/* Wishlist */}
                  <a href="">
                    <FiHeart />
                    <span className="badge-count">0</span>
                  </a>
                </div>

                {/* Account */}
                <div className="icon-block text-center d-flex  align-items-center">
                  <div>
                    <FiUser size={26} />
                  </div>

                  <div className="icon-label">
                    My Account
                    <br />
                    <span href="#" className="login-link">
                      Log In
                    </span>
                  </div>
                </div>

                {/* Cart */}
                <div className="icon-block position-relative text-center d-flex  align-items-center">
                  <div className="position-relative text-center">
                    {/* shopping cart */}
                    <a href="">
                      <HiOutlineShoppingBag size={26} />
                      <span className="badge-count">0</span>
                    </a>
                  </div>
                  <div className="badge-count">
                    My Cart
                    <div className="cart-amount">$0.00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 1st navbar complete */}

        {/* 2nd navbar start */}

        <nav className="navbar navbar-expand-lg  px-4 py-2 shadow-sm bg-white">
          <div className="container-fluid" style={{ maxWidth: "1380px" }}>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex align-items-lg-center gap-lg-3">
                {/* Bootstrap dropdown */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-dark fw-semibold p-0"
                    href="#"
                    id="categoriesDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    All Categories
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="categoriesDropdown"
                  >
                    <li>
                      <a className="dropdown-item" href="#action1">
                        FRUITS
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#action2">
                        COLLECTION
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#action3">
                        SHOP
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#action4">
                        BLOGS
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#action5">
                        BAKERY
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#action6">
                        GROCERY
                      </a>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <Link to="/" className="nav-link text-dark fw-semibold">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Top" className="nav-link text-dark fw-semibold">
                    Top Product
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Best" className="nav-link text-dark fw-semibold">
                    Best Product
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/About" className="nav-link text-dark fw-semibold">
                    About Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Blog" className="nav-link text-dark fw-semibold">
                    Blog
                  </Link>
                </li>
              </ul>

              <div className="d-flex justify-content-start justify-content-lg-end mt-3 mt-lg-0">
                <Button
                  variant="success"
                  className="d-flex align-items-center justify-content-center gap-2 rounded px-3 py-2"
                >
                  <FaGift /> Festival Gift Offers
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* 2nd navbar complete */}
      </div>
    </div>
  );
}

export default Header;
