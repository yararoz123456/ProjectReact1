import React from "react";
import "./Header.css"; // ملف CSS مخصص إن أردت

function Header() {
  return (
    <nav class="navbar navbar-expand-lg">
      <div className="container">
        <h2>
          <a class="navbar-brand" href="#">
            Portfolio
          </a>
        </h2>
        <button
        
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">
          <div class="spacer"></div>

          <ul class="navbar-nav me-3 ulHeader">
            <li class="nav-item">
              <a class="nav-link" href="#skills">
                Skills
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#projects">
                Projects
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                Links
              </a>
            </li>
          </ul>

          <ul class="navbar-nav d-flex flex-row gap-4 me-3 iconHeader d-none d-lg-flex">
            <li class="nav-item">
              <a class="nav-link" href="#">
                <i class="fab fa-facebook-f"></i>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                <i class="fab fa-whatsapp"></i>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                <i class="fab fa-twitter"></i>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">
                <i class="fab fa-instagram"></i>
              </a>
            </li>
          </ul>

          <button class="btn btn-primary custom-btn mt-4  mt-lg-0 btn-left">Let's Connect</button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
