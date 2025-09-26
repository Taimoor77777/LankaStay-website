import React from "react";
import NavigationBar from "../components/NavigationBar";
import SectionOne from "../components/SectionOne";
import SectionTwo from "../components/SectionTwo";
import SectionThree from "../components/SectionThree";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <NavigationBar />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <Footer />
    </>
  );
}
