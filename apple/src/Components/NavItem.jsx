import React from "react";
import { Link } from "react-router-dom";
function NavItem({ to, children, onClick, className = "nav-link " }) {
  return (
    <>
      <li className="nav-item">
        <Link to={to} className={className} onClick={onClick}>
          {children}
        </Link>
      </li>
    </>
  );
}

export default NavItem;
