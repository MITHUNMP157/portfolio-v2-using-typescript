import React from "react";
import "./App.css";
import Greeting from "./components/Greeting";
import Header from "./components/Header";
import About from "./components/About";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import Profile from "./components/Profile";

const App: React.FC = () => {
  const portfolioData = {
    name: "Mithun MP",
    role: "MERN Stack Developer",
    tagline:
      "Crafting elegant code and scalable systems with modern web technologies.",
    email: "mithunmp@gmail.com",
    linkedIn: "https://in.linkedin.com/in/dummy-link-775982111",
  };

  return (
    <div className="App">
      {/* <Greeting name="Mithun" age={28} />
      <Greeting name="Vishnu" /> */}
      <Header name={portfolioData.name} role={portfolioData.role} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <About />
              <Project />
              <Contact
                email={portfolioData.email}
                linkedIn={portfolioData.linkedIn}
              />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route
          path="/profile"
          element={
            <Profile name={portfolioData.name} role={portfolioData.role} />
          }
        />
        <Route
          path="/contact"
          element={
            <Contact
              email={portfolioData.email}
              linkedIn={portfolioData.linkedIn}
            />
          }
        />
      </Routes>
      <Footer name={portfolioData.name} />
    </div>
  );
};

export default App;
