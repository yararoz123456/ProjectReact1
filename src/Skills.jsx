import React from "react";
import "./Skills.css";
import { VarContext } from "./Context/variablecontextcircle";
import { useContext } from "react";
import { useRef } from "react";
import Circle from "./sircle";
const Skills = () => {
  const scroolRef = useRef(null);

  const scrollLeft = () => {
    scroolRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scroolRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  const data = useContext(VarContext);
  const datasircle = data.map((data) => {
    return (
      <div key={data.id} className="circledata" id="skills">
        <Circle variablecircle={data.variablecircle} cirlce={data.cirlce} />
        <p>{data.name}</p>
      </div>
    );
  });

  return (
    <div className="skills text-center text-light pt-5">
      <div className="container divskills">
        <h2 className="text-center">Skills</h2>
        <p className="p-skills">You can see My skills Here</p>
        <button className="arrow arrowleft d-sm-none d-md-block" onClick={scrollLeft}>
          <i class="fas fa-chevron-left"></i>
        </button>
        <div className="divdata mt-5" ref={scroolRef}>
          {datasircle}
        </div>
        <button className="arrow arrowright d-sm-none d-md-block" onClick={scrollRight}>
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};
export default Skills;
