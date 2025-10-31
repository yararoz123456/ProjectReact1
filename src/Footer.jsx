import "./Footer.css";
const Footer = () => {
  return (
    <div className="footersection">
      <div className="contentfooter container">
        <h2>Portfolio</h2>
        <div>
          <ul class="d-flex justify-content-end flex-row gap-4 me-3 iconHeader d-none d-lg-flex">
            <li class="">
              <a class="" href="#">
                <i class="fab fa-facebook-f"></i>
              </a>
            </li>
            <li class="">
              <a class="" href="#">
                <i class="fab fa-whatsapp"></i>
              </a>
            </li>
            <li class="">
              <a class="" href="#">
                <i class="fab fa-twitter"></i>
              </a>
            </li>
            <li class="">
              <a class="" href="#">
                <i class="fab fa-instagram"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Footer;
