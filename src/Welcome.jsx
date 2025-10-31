import { useEffect, useRef, useState } from "react";
import "./Welcome.css";
import Typed from "typed.js";
const Welcome = () => {
  const Typewriter = () => {
    const typedRef = useRef(null);

    useEffect(() => {
      const typed = new Typed(typedRef.current, {
        strings: ["FrontEnd Developer "],
        typeSpeed: 100,
        backSpeed: 40,
        loop: true,
      });

      return () => {
        typed.destroy(); // تنظيف عند إزالة المكون
      };
    }, []);
    return <span ref={typedRef} className="spanwriter fs-1" />;
  };

  return (
    <div class="Welcome">
      <div className="container">
        <div className="parentwelcome">
          <div className="welcomecontent">
            <h2 className="title1 mt-sm-5 mt-lg-4">Welcome All in my Portifolio</h2>
            <p className="fs-sm-1"> 
              Hi ! I'm Yarob Awwad I'm <Typewriter />
            </p>
            <span>
              hello every body I have a 8 month Of Experince In Web Development
            </span>
          </div>

          <div className="welcomeimg d-sm-none d-lg-block">
            <img
            className="mt-5 imgspace"
              src="/img/Copilot_20251016_224606.png"
              alt=""
              width="500"
              height="500"
            />
          </div>
        </div>
        <p className="mt-4 pr-icon">
          Let's Content <i class="fas fa-arrow-circle-right"></i>
        </p>
      </div>
    </div>
  );
};
export default Welcome;
