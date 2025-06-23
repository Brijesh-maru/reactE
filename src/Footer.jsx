import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { FaCarSide } from "react-icons/fa6";
import { RiExchangeDollarLine } from "react-icons/ri";
import { LuBox } from "react-icons/lu";
import { MdOutlineWatchLater } from "react-icons/md";
import { LuDot } from "react-icons/lu";
import { FiPhoneCall } from "react-icons/fi";
import { SlSocialFacebook } from "react-icons/sl";
import { BsPinterest } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";
import { FaCcVisa } from "react-icons/fa6";
import { FaCcMastercard } from "react-icons/fa";
import { FaCcAmex } from "react-icons/fa6";
import { FaPaypal } from "react-icons/fa";
import { FaCcDinersClub } from "react-icons/fa";
import { SiDiscover } from "react-icons/si";
import { PiCopyrightLight } from "react-icons/pi";

function Footer() {
  return (
    <div>
      {/* footer section start */}

      <div className="footer py-5 px-3">
        <div className="container custom-container">
          <div className="row text-center text-lg-start g-4">
            <div className="col-6 col-md-3 feature_col">
              <div className="feature-icon">
                <FaCarSide />
              </div>
              <h4>Free Shipping</h4>
              <p>On Order $23 - 7 Days A Week</p>
            </div>
            <div className="col-6 col-md-3 feature_col">
              <div className="feature-icon">
                <RiExchangeDollarLine />
              </div>
              <h4>Money Back Guarantee</h4>
              <p>Send Within 30 days</p>
            </div>
            <div className="col-6 col-md-3 feature_col">
              <div className="feature-icon">
                <LuBox />
              </div>
              <h4>Free Returns</h4>
              <p>Free 90 days returns policy</p>
            </div>
            <div className="col-6 col-md-3 feature_col">
              <div className="feature-icon">
                <MdOutlineWatchLater />
              </div>
              <h4>24/7 Customer Service</h4>
              <p>Call us 24/7 at 000 -123 - 455</p>
            </div>
          </div>

          <div className="footmiddle mt-5 border-top border-bottom py-5">
            <div className="row g-4">
              <div className="col-12 col-md-6 col-lg-3">
                <img
                  src={require("./images/footerlogo.webp")}
                  alt="Logo"
                  className="img-fluid"
                />
                <p className="text-white mt-3">
                  Must explain to you this mistaken idea of denouncing pleasure
                  and praising pain...
                </p>
              </div>
              <div className="col-6 col-md-3">
                <h6>Products</h6>
                <ul className="list-unstyled">
                  <li>
                    <LuDot /> Fruits & Vegetables
                  </li>
                  <li>
                    <LuDot /> Grocery & Staples
                  </li>
                  <li>
                    <LuDot /> Meats & Sea Foods
                  </li>
                  <li>
                    <LuDot /> Breakfast & Dairy
                  </li>
                </ul>
              </div>
              <div className="col-6 col-md-3">
                <h6>Service</h6>
                <ul className="list-unstyled">
                  <li>
                    <LuDot /> About Us
                  </li>
                  <li>
                    <LuDot /> Privacy Policy
                  </li>
                  <li>
                    <LuDot /> Shipping
                  </li>
                  <li>
                    <LuDot /> FAQs
                  </li>
                  <li>
                    <LuDot /> Delivery Info
                  </li>
                </ul>
              </div>
              <div className="col-12 col-md-3">
                <h6>Extras</h6>
                <ul className="list-unstyled">
                  <li>
                    <LuDot /> Search
                  </li>
                  <li>
                    <LuDot /> Blog
                  </li>
                  <li>
                    <LuDot /> All Collections
                  </li>
                  <li>
                    <LuDot /> All Products
                  </li>
                  <li>
                    <LuDot /> Contact
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row mt-5 text-center text-md-start">
            <div className="col-12 col-md-4 mb-4">
              <h5>Newsletter</h5>
              <p>
                Get now free <strong>20% discount</strong> for all products on
                your first order!
              </p>
              <div className="d-flex flex-column flex-sm-row">
                <input
                  type="email"
                  className="form-control me-sm-2 mb-2 mb-sm-0"
                  placeholder="Email"
                />
                <button className="btn btn-subscribe">Subscribe</button>
              </div>
            </div>
            <div className="col-12 col-md-4 mb-4">
              <h5>Contact Us</h5>
              <p>
                9070 Green Lake Drive Chevy Chase, MD
                <br />
                20815 India
              </p>
              <button className="f-call">
                <FiPhoneCall />
                <span>0123-456-789</span>
              </button>
            </div>
            <div className="col-12 col-md-4 text-center text-md-start">
              <h5>Follow Us</h5>
              <div className="mb-3 d-flex justify-content-center justify-content-md-start flex-wrap">
                <button className="b-marg">
                  <SlSocialFacebook />
                </button>
                <button className="b-marg">
                  <BsPinterest />
                </button>
                <button className="b-marg">
                  <FaInstagram />
                </button>
              </div>
              <h5>Payment</h5>
              <div className="d-flex justify-content-center justify-content-md-start flex-wrap">
                <button className="b-marg">
                  <FaCcVisa />
                </button>
                <button className="b-marg">
                  <FaCcMastercard />
                </button>
                <button className="b-marg">
                  <FaCcAmex />
                </button>
                <button className="b-marg">
                  <FaPaypal />
                </button>
                <button className="b-marg">
                  <FaCcDinersClub />
                </button>
                <button className="b-marg">
                  <SiDiscover />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* footer section complete */}
    </div>
  );
}

export default Footer;
