import React from "react";
import { FiHeart } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import "bootstrap/dist/css/bootstrap.min.css";
import { Dropdown, Button } from "react-bootstrap";
import { FaGift } from "react-icons/fa";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";
import { RxStarFilled } from "react-icons/rx";
import { RxStar } from "react-icons/rx";
import { MdOutlineKeyboardDoubleArrowUp } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { IoPerson } from "react-icons/io5";
import Carousel from "react-bootstrap/Carousel";
import Header from "./Header";
import Footer from "./Footer";

function Home() {
  return (
    <div>
      <Header />
      {/* slider section start */}

      <div className="custom-carousel-wrapper">
        <Carousel controls={false}>
          <Carousel.Item>
            <div
              className="sliders11 d-flex align-items-center text-white"
              style={{
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "500px",
                width: "100%",
              }}
            >
              <div className="container text-start">
                <div className="row">
                  <div className="col-lg-8 col-md-10 col-12">
                    <h5 className="text-success mb-3">
                      fresh 100% organic food
                    </h5>
                    <h2 className="text-dark fw-bold mb-3">
                      discover new amazing grocery deals
                    </h2>
                    <span className="d-block text-warning fs-5 mb-4">
                      The most healthy organic food is safe for health.
                    </span>
                    <a href="/collections" className="btn btn-danger px-4 py-2">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div
              className="sliders12 d-flex align-items-center text-white"
              style={{
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "500px",
                width: "100%",
              }}
            >
              <div className="container text-start">
                <div className="row">
                  <div className="col-lg-8 col-md-10 col-12">
                    <h5 className="text-success mb-3">
                      fresh 100% organic food
                    </h5>
                    <h2 className="text-dark fw-bold mb-3">
                      discover new amazing grocery deals
                    </h2>
                    <span className="d-block text-warning fs-5 mb-4">
                      The most healthy organic food is safe for health.
                    </span>
                    <a href="/collections" className="btn btn-danger px-4 py-2">
                      shop now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </div>

      {/* slider section complete */}
      {/* shop category section start */}

      {/* shop category section complete */}
      {/* discount code section start */}
      <div className="container my-4">
        <div className="banner">
          <div className="d-flex flex-column flex-md-row align-items-center gap-3">
            <div className="highlight-text fs-5">
              Super Discount For Your
              <span className="link-text"> First Purchase.</span>
            </div>
            <button className="green-btn">Free Offer</button>
          </div>
          <div className="text-dark mt-3 mt-md-0">
            Use discount code in check out !
          </div>
        </div>
      </div>
      {/* discount code section complete */}
      {/* sale section start */}

      <div className="container">
        <div className="row">
          <div className="col-sm-4 col-12 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <img
                src={require("./images/discount1.webp")}
                alt="Discount"
                className="card-img-top"
                style={{ objectFit: "cover", height: "200px" }}
              />
              <div className="card-body">
                <h6 className="text-success fw-bold">Weekend Discount 40%</h6>
                <h5 className="card-title">Feed your family the best health</h5>
                <p className="card-text">Eat one every day</p>
                <a
                  href="/collections/best-product"
                  className="shopnow btn btn-primary"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-4 col-12 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <img
                src={require("./images/discount2.webp")}
                alt="Discount"
                className="card-img-top"
                style={{ objectFit: "cover", height: "200px" }}
              />
              <div className="card-body">
                <h6 className="text-success fw-bold">Weekend Discount 40%</h6>
                <h5 className="card-title">Feed your family the best health</h5>
                <p className="card-text">Eat one every day</p>
                <a
                  href="/collections/best-product"
                  className="shopnow btn btn-primary"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-4 col-12 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <img
                src={require("./images/discount3.webp")}
                alt="Discount"
                className="card-img-top"
                style={{ objectFit: "cover", height: "200px" }}
              />
              <div className="card-body">
                <h6 className="text-success fw-bold">Weekend Discount 40%</h6>
                <h5 className="card-title">Feed your family the best health</h5>
                <p className="card-text">Eat one every day</p>
                <a
                  href="/collections/best-product"
                  className="shopnow btn btn-primary"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* sale section compelete */}

      {/* best product section start */}
      <section className="my-lg-14 my-8">
        <div className="container">
          <div className="row">
            <div className="mb-6 col-12">
              <h3 className="mb-0 mt-5" style={{ fontSize: "38px" }}>
                Best Products
              </h3>

              <p
                className="mt-15"
                style={{ fontSize: "18px", marginTop: "15px" }}
              >
                Dont miss this opportunity at a special discount just for this
                week.
              </p>
            </div>
          </div>
          <div className="g-4 row row-cols-lg-5 row-cols-md-3 row-cols-2 mt-3">
            {/*  ITEM- 1 */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p1.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark  text-decoration-none">
                      Nature's Super Foods - Ragi Flour/Ragi Hittu
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 900.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-1 COMPLETE */}
            {/* ITEM-2 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <span className="custom-badge badge bg-danger">sale</span>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p2.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>
                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Organic Cold Pressed Sunflower Cooking Oil
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 600.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-2 COMPLETE */}
            {/* ITEM-3 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p3.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6 ">
                    <a href="#" className="text-dark text-decoration-none ">
                      Stabarray And Rosemarry Preserve
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 800.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-3 COMPLETE */}
            {/* ITEM-4 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p4.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Salted Puffed Rice Kadle Puri Murmure
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 300.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-4 COMPLETE */}
            {/* ITEM-5 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p5.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Teaveda Naturally Good , Made From Natural
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 100.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-5 COMPLETE */}
            {/* ITEM-6 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p6.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6 ">
                    <a href="#" className="text-dark text-decoration-none ">
                      Sambhar Onion - Peeled (Small Onion)
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 35.00</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-6 COMPLETE */}
            {/* ITEM-7 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p7.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Swan Down - Cake Floor Eggs Free
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 200.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-7 COMPLETE */}
            {/* ITEM-8 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <span className="custom-badge badge bg-danger">sale</span>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p8.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Detergent Powder - Active Powder Fresh
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 240.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-8 COMPLETE */}
            {/* ITEM-9 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p9.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Gold Means - All Purpose Floor Fresh
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 100.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-9 COMPLETE */}
            {/* ITEM-10 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p10.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Top Mixed Fruits Naturally Healty Fresh
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 50.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-10 COMPLETE */}
          </div>
        </div>
      </section>
      {/*best product section  complete */}

      {/* special product section start */}
      <section className="my-lg-14 my-8">
        <div className="container">
          <div className="row">
            <div className="mb-6 col-12">
              <h3 className="mb-0 mt-5" style={{ fontSize: "38px" }}>
                Special Products
              </h3>

              <p
                className="mt-15"
                style={{ fontSize: "18px", marginTop: "15px" }}
              >
                Dont miss this opportunity at a special discount just for this
                week.
              </p>
            </div>
          </div>

          <div className="contain d-flex">
            <div className="card mb-3" style={{ maxWidth: 650 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={require("./images/p1.webp")}
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h2 className="fs-6">
                      <a
                        href="#"
                        className="text-dark  text-decoration-none"
                        style={{ fontSize: "26px" }}
                      >
                        Nature's Super Foods - Ragi Flour/Ragi Hittu
                      </a>
                    </h2>
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStar />
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div>
                        <span className="text-dark">$ 100.0</span>
                      </div>
                      <div>
                        <a
                          href="#"
                          role="button"
                          tabIndex={0}
                          className="btn btn-success btn-sm btn btn-success"
                        >
                          <i className="bi bi-plus">add</i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card mb-3" style={{ maxWidth: 650 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={require("./images/p2.webp")}
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h2 className="fs-6">
                      <a
                        href="#"
                        className="text-dark  text-decoration-none"
                        style={{ fontSize: "26px" }}
                      >
                        Organic Cold Pressed Sunflower Cooking Oil
                      </a>
                    </h2>
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStarFilled />
                    <RxStar />
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div>
                        <span className="text-dark">$ 100.0</span>
                      </div>
                      <div>
                        <a
                          href="#"
                          role="button"
                          tabIndex={0}
                          className="btn btn-success btn-sm btn btn-success"
                        >
                          <i className="bi bi-plus">add</i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* special product section complete */}

      {/* topretted section start */}
      <section className="my-lg-14 my-8">
        <div className="container">
          <div className="row">
            <div className="mb-6 col-12">
              <h3 className="mb-0 mt-5" style={{ fontSize: "38px" }}>
                Topretted Products
              </h3>

              <p
                className="mt-15"
                style={{ fontSize: "18px", marginTop: "15px" }}
              >
                Dont miss this opportunity at a special discount just for this
                week.
              </p>
            </div>
          </div>
          <div className="g-4 row row-cols-lg-5 row-cols-md-3 row-cols-2 mt-3">
            {/*  ITEM- 1 */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p1.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark  text-decoration-none">
                      Nature's Super Foods - Ragi Flour/Ragi Hittu
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 900.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-1 COMPLETE */}
            {/* ITEM-2 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <span className="custom-badge badge bg-danger">sale</span>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p2.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>
                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Organic Cold Pressed Sunflower Cooking Oil
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 600.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-2 COMPLETE */}
            {/* ITEM-3 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p3.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6 ">
                    <a href="#" className="text-dark text-decoration-none ">
                      Stabarray And Rosemarry Preserve
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 800.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-3 COMPLETE */}
            {/* ITEM-4 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p4.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Salted Puffed Rice Kadle Puri Murmure
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 300.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-4 COMPLETE */}
            {/* ITEM-5 START */}
            <div className="col">
              <div className="card-product card">
                <div className="card-body">
                  <div className="text-center position-relative">
                    <div className="position-absolute top-0 start-0">
                      <div className="d-flex gap-1 flex-column">
                        <span className="custom-badge badge bg-danger">
                          sale
                        </span>
                      </div>
                    </div>
                    <a href="#">
                      <img
                        src={require("./images/p5.webp")}
                        alt
                        className="mb-3 img-fluid"
                      />
                    </a>
                  </div>

                  <h2 className="fs-6">
                    <a href="#" className="text-dark text-decoration-none">
                      Teaveda Naturally Good , Made From Natural
                    </a>
                  </h2>
                  <RxStarFilled />
                  <RxStarFilled />
                  <RxStar />
                  <RxStar />
                  <RxStar />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="text-dark">$ 100.0</span>
                    </div>
                    <div>
                      <a
                        href="#"
                        role="button"
                        tabIndex={0}
                        className="btn btn-success btn-sm btn btn-success"
                      >
                        <i className="bi bi-plus">add</i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ITEM-5 COMPLETE */}
          </div>
        </div>
      </section>
      {/* topretted section complete */}
      {/* slide 3 section start */}

      <div
        className="img_sil3 container-fluid text-white d-flex align-items-center"
        style={{
          // backgroundImage: `url(${require("./images/slider3.jpg")})`,
          backgroundImage: `url(${require("./images/slider3.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          // width: "1350px",
          height: "500px",
          borderRadius: "5px",
          marginBottom: "20px",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-10 col-12">
              <h5 className="text-success mb-3">Think with Heart</h5>
              <h2 className="text-dark fw-bold mb-3 fs-3 fs-md-2">
                Spice Manna Rich Fiery Sweet Linging Ginger Taste
              </h2>
              <span className="d-block fs-5 text-dark mb-4">
                Get Up To 30% Off
              </span>
              <div className="banner__buttons">
                <a
                  href="/collections"
                  className="btn btn-success px-4 py-2 text-white"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* slide 3 section complete */}

      {/* latest vlog section start */}

      <div className="container-1380 py-5">
        <div className="mb-6 col-12">
          <h3 className="mb-0 mt-2" style={{ fontSize: "38px" }}>
            Latest Blog
          </h3>

          <p className="mt-15" style={{ fontSize: "18px", marginTop: "15px" }}>
            Dont miss this opportunity at a special discount just for this week.
          </p>
        </div>
        <div className="row g-4">
          <div className="card-main1 col-12 col-md-6 col-lg-4">
            <div className="card-main shadow-sm">
              <img
                src={require("./images/glocery1.jpg")}
                className="card-img-top img-fluid"
                alt="Grocery 1"
                style={{
                  backgroundSize: "cover",
                  borderRadius: "5px",
                }}
              />
              <div className="card-body">
                <span className="text-success fw-semibold d-block mb-1">
                  Grocery
                </span>
                <h5 className="card-title fw-bold">
                  Donec Fermentum Augue Vitae Turpis Commodo, At Cursus Purus
                  Porta.
                </h5>
                <div className="d-flex align-items-center text-muted small my-2">
                  <SlCalender /> Mar 05, 2022
                  <span className="person">
                    {" "}
                    <IoPerson /> Romit Gabani
                  </span>
                </div>
                <a href="#" className="btn btn-success mt-3 px-4">
                  Read More
                </a>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="card-main shadow-sm">
              <img
                src={require("./images/glocery2.jpg")}
                className="card-img-top img-fluid"
                alt="Grocery 1"
                style={{
                  backgroundSize: "cover",
                }}
              />
              <div className="card-body">
                <span className="text-success fw-semibold d-block mb-1">
                  Grocery
                </span>
                <h5 className="card-title fw-bold">
                  Donec Fermentum Augue Vitae Turpis Commodo, At Cursus Purus
                  Porta.
                </h5>
                <div className="d-flex align-items-center text-muted small my-2">
                  <SlCalender /> Mar 05, 2022
                  <span className="person">
                    {" "}
                    <IoPerson /> Romit Gabani
                  </span>
                </div>
                <a href="#" className="btn btn-success mt-3 px-4">
                  Read More
                </a>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card-main shadow-sm">
              <img
                src={require("./images/glocery3.jpg")}
                className="card-img-top img-fluid"
                alt="Grocery 1"
                style={{
                  backgroundSize: "cover",
                }}
              />
              <div className="card-body">
                <span className="text-success fw-semibold d-block mb-1">
                  Grocery
                </span>
                <h5 className="card-title fw-bold">
                  Donec Fermentum Augue Vitae Turpis Commodo, At Cursus Purus
                  Porta.
                </h5>
                <div className="d-flex align-items-center text-muted small my-2">
                  <SlCalender /> Mar 05, 2022
                  <span className="person">
                    {" "}
                    <IoPerson /> Romit Gabani
                  </span>
                </div>
                <a href="#" className="btn btn-success mt-3 px-4">
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* latest blog section complete */}
      <Footer />
    </div>
  );
}
export default Home;
