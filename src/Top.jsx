import React from "react";
import Header from "./Header";
import { RxStarFilled } from "react-icons/rx";
import { RxStar } from "react-icons/rx";
import Footer from "./Footer";

function Top() {
  return (
    <div>
      <Header />
      {/* top product section start */}
      <section className="my-lg-14 my-8">
        <div className="container">
          <div className="row">
            <div className="mb-6 col-12">
              <h3 className="topretted mb-0 " style={{ fontSize: "38px" }}>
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
      {/* top product section complete */}
      <Footer />
    </div>
  );
}

export default Top;
