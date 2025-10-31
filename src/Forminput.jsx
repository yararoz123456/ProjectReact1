import './forminput.css'
const Forminput=()=>{
    return(
        <form className="row forminput gap-3">
            <input className="col-sm-12 col-md-6" type="text" placeholder="First Name"   />
            <input className="col-sm-12 col-md-6" type="text" placeholder="Last Name"   />
            <input className="col-sm-12 col-md-6" type="email" placeholder="Email Address" />
            <input className="col-sm-12 col-md-6" type="text" placeholder="Phone" />
            <textarea  rows={"9"} cols={"13"} placeholder="Messege"></textarea>
            <button type="submit">Send</button>
        </form>
    );
}
export default Forminput 