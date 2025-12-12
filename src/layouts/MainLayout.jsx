import React from "react";
import Navbar from "../Components/common/Navbar";
import Footer from "../Components/common/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="flex-grow-1">{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;
