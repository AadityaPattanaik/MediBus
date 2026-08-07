import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h1>MediBus</h1>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/hospitals">
            Hospitals
          </Link>
        </li>

        <li>
          <Link to="/medicine">
            Medicine
          </Link>
        </li>

        <li>
          <Link to="/assistant">
            AI Assistant
          </Link>
        </li>

        <li>
          <Link to="/doctors">
            Doctors
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;