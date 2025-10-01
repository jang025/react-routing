// src/components/NavBar/NavBar.jsx
import { Link, NavLink } from "react-router";

const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/pokemon">Pokemon</NavLink>
        </li>
        <li>
          <Link to="/pokemon/new">New Pokemon</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
