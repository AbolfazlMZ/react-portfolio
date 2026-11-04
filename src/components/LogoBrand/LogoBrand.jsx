import { Link } from "react-router";
import icon from "../../assets/images/icon.svg";

function LogoBrand() {
  return (
    <Link to="/home" className="flex items-center gap-2 font-bold">
      <img src={icon} alt="Icon" className="size-4" />
      <h1>AbolfazlMZ</h1>
    </Link>
  );
}

export default LogoBrand;
