import { Link } from "react-router-dom";
import { useState } from "react";
import apple_logo from "../images/icons/logo.png";
import Search from "../images/icons/search-icon.png";
import cart from "../images/icons/cart.png";
import { navItems } from "../Data/DataStore";
import NavItem from "../Components/NavItem";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  const iconStyle = { width: "18px", height: "18px" };
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link to="/" className="navbar-brand d-lg-none" onClick={closeMenu}>
          <img src={apple_logo} alt="Apple" style={iconStyle} />
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto align-items-start gap-lg-3">
            <NavItem
              to="/"
              onClick={closeMenu}
              className="d-none d-lg-block nav-link "
            >
              <img src={apple_logo} alt="Apple" style={iconStyle} />
            </NavItem>

            {navItems.map((link) => (
              <NavItem key={link.path} to={link.path} onClick={closeMenu}>
                {link.name}
              </NavItem>
            ))}

            <NavItem to="/search" onClick={closeMenu}>
              <img
                src={Search}
                alt="Search"
                style={{ width: "13px", marginTop: "5px" }}
              />
            </NavItem>

            <NavItem to="/cart" onClick={closeMenu}>
              <img
                src={cart}
                alt="Cart"
                style={{ width: "13px", marginTop: "2px" }}
              />
            </NavItem>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
