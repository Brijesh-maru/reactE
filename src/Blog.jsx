import React from "react";
import Header from "./Header";
import Footer from "./Footer";

function Blog() {
  return (
    <div>
      <Header />

      <div className="news-section">
        <h1 className="heading">
          <span>News</span>
        </h1>

        <div className="product-section">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div className="blog-articles" key={i}>
              <article className="article-card">
                <div className="wbblogimg">
                  <a
                    href="#"
                    className="article-content"
                    style={{ paddingBottom: "70%" }}
                  >
                    <img
                      src={require(`./images/latest1.jpg`)} // Update image names accordingly
                      alt="News Article"
                      loading="lazy"
                      className="img-fluid"
                    />
                  </a>
                </div>
                <div className="wbblogimgdesc">
                  <div className="tag-section">
                    <a className="blog-tags" href="#">
                      Grocery
                    </a>
                  </div>
                  <h2 className="newshead">
                    Donec fermentum augue vitae turpis commodo, at cursus purus
                    porta.
                  </h2>
                  <p className="wbblogtxt">
                    Maecenas mauris elit, iaculis non ipsum in, rutrum facilisis
                    elit. Quisque vel pretium ipsum...
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Blog;
