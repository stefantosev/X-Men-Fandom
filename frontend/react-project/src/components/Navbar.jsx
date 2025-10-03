import "./Navbar.css";
import {Link} from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
  
      <div className="nav-logo">
        <Link to="/">
          <img
            src="https://logos-world.net/wp-content/uploads/2022/02/X-Men-Logo-1987.png"
            alt="X-Men Logo"
          />
        </Link>
      </div>

    
      <div className="nav-links">
        <Link to="/heroes">Heroes</Link>
        <Link to="/villains">Villains</Link>
        <Link to="#">Teams</Link>
      </div>
    </nav>
  );
};

export default Navbar;