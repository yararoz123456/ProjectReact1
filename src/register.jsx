import ContentRegister from "./contentRegister";
import "./register.css";
import See from "./seeproject";
const Register = () => {
  return (
    <div className="register py-5 mt-5">
      <div className="container">
        <div className="contentregister d-flex">
          <div className="divimg">
            <img
              className="d-sm-none d-md-block"
              src="./img/manspace.png"
              width="700"
              height="550"
            />
          </div>
          <div>
            <ContentRegister />
          </div>
        </div>
      </div>

      <>
        <See />
      </>
    </div>
  );
};
export default Register;
