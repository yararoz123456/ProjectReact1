import "./buttonsproject.css";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Section1projects from "./section1projects";
import Section2register from "./register";
const Buttons = () => {
  return (
    <BrowserRouter>
      <div>
        <NavLink to={"/section1"}>
          <button className="buttonprojects button1">1st Section</button>
        </NavLink>
        <NavLink to={"/section2"}>
          <button className="buttonprojects">2st Section</button>
        </NavLink>
        <NavLink to={"/section3"}>
          <button className="button3 buttonprojects">3st Section</button>
        </NavLink>
      </div>
      <Routes>
        <Route path="/section1" element={<Section1projects />} />
        <Route path="/section2" element={<></>} />
        <Route path="/section3" element={<p className="mt-4 p-3">My name is Yarob , I live is Syria , Homs center , These are some of mu projects</p>} />
      </Routes>
    </BrowserRouter>
  );
};
export default Buttons;
