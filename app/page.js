'use client'
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Highlights from "./components/Highlights";
import Education from "./components/Education";
import Project from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Project />
      <Education />
      <Highlights />
      <Contact />
      <Footer />
    </>
  );
}
