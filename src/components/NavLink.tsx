import { NavLink } from "react-router-dom";

export function MyAppNav() {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "text-red-500" : "text-black")}
      >
        Home
      </NavLink>
    </nav>
  );
}

export default MyAppNav;