
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const cart = useSelector((state) => state.cart.cart);

  return (
    <nav>
      <Link to="/" className="logo">
        Ecomzy
      </Link>

      <div>
        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/cart" className="nav-link">
          Cart 🛒 ({cart.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
