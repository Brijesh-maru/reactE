import React from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./Home";
import "./App.css";
// import Navbar from "./Navbar";
import { Routes, Route } from "react-router-dom";
import Top from "./Top";
import Best from "./Best";
import About from "./About";
import Blog from "./Blog";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="Top" element={<Top />} />
        <Route path="Best" element={<Best />} />
        <Route path="About" element={<About />} />
        <Route path="Blog" element={<Blog />} />
        {/* <Route path="" element={< />} /> */}
      </Routes>
    </div>
  );
}

export default App;
