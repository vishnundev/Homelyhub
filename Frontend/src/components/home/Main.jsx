// src/components/home/Home.jsx

import React from "react";
import PropertyList from "./PropertyList";
import Footer from "./Footer";
import "../../css/Home.css";

const Home = () => {
  return (
    <div>
      <PropertyList />
      <Footer />
    </div>
  );
};

export default Home;