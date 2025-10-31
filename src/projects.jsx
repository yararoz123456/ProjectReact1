import React from "react";
import './projects.css'
import Buttons from "./buttonprojects";
const Projects=()=>{
    return(
          <div className="projects text-center text-light pt-5" id="projects">
      <div className="divprojects">
        <h2>My Projects</h2>
        <p>My name is Yarob , I live is Syria , Homs center , These are some of mu projects</p>
        <Buttons  />
        </div>
      </div>
    );
}
export default Projects;