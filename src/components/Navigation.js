// IF WE WANT THAT NAVIGATION WORK, WE WILL ADD THE NAVIGATION COMPONENT IN THE HOME AND ABOUT PAGE
import React from "react";
import { NavLink } from "react-router-dom"; // IN REACT WE NOT USE THE <a></a> balise, we import from the library react-router-dom NavLink, which is jsut the "<a>" balise, but for react
const Navigation = () => {
  return (
    <div className="navigation">
      <ul>
        <NavLink
          to="/"
          className={(navlink) => (navlink.isActive ? "isActiveStyle" : "")} // isActive is a property of navlink, if the link is active we add the class isActiveStyle, else we add nothing
        >
          {/* "to" is the path were the navlink will send us if we click on home */}
          <li>Home</li>
        </NavLink>
        <NavLink
          to="/about"
          className={(navLink) => (navLink.isActive ? "isActiveStyle" : "")}
        >
          {/* will send us to About component */}
          <li>About</li>
        </NavLink>
        <NavLink
          to="/blog"
          className={(navLink) => (navLink.isActive ? "isActiveStyle" : "")}
        >
          <li>Blog</li>
        </NavLink>
      </ul>
    </div>
  );
};

export default Navigation;
