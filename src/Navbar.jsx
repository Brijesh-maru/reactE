import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Dropdown, Button } from "react-bootstrap";
import { FaGift } from "react-icons/fa";

function Navbar() {
  return (
    <div>
      <nav className="d-flex align-items-center justify-content-between px-4 py-2 bg-white shadow-sm">
        <div className="d-flex align-items-center gap-4">
          <Dropdown>
            <Dropdown.Toggle
              variant="link"
              className="text-dark fw-bold text-decoration-none p-0"
            >
              All Categories
            </Dropdown.Toggle>
            <Dropdown.Menu>n
              <Dropdown.Item href="#action1">Category 1</Dropdown.Item>
              <Dropdown.Item href="#action2">Category 2</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <a href="#" className="text-dark text-decoration-none">
            Home
          </a>
          <a href="#" className="text-dark text-decoration-none">
            Top Product
          </a>
          <a href="#" className="text-dark text-decoration-none">
            Best Product
          </a>
          <a href="#" className="text-dark text-decoration-none">
            About Us
          </a>
          <a href="#" className="text-dark text-decoration-none">
            Blog
          </a>
        </div>

        <Button
          variant="success"
          className="d-flex align-items-center gap-2 rounded-3 px-3"
        >
          <FaGift />
          Festival Gift Overs
        </Button>
      </nav>
    </div>
  );
}

export default Navbar;
