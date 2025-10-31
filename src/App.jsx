import { useState } from "react";
import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import axios from "axios";
import { useReducer } from "react";
import { useRef } from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { VarContext } from "./Context/variablecontextcircle";
import { useContext } from "react";
//MY COMPONENT
import Header from "../Header";
import Welcome from "./Welcome";
import Skills from "./Skills";
import Projects from "./projects";
import Register from "./register";
import Footer from "./Footer";
function App() {
  const datacircle=useContext(VarContext)
  return (
    <div className="ViewProject">
      <Header />
      <Welcome />
      <VarContext.Provider value={datacircle}>
        <Skills />
      </VarContext.Provider>
      <Projects />
      <Register />
      <Footer />
    </div>
  );
}

export default App;
