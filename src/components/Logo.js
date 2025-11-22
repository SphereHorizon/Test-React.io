import React from "react";
const Logo = () => {
  return (
    <div className="Logo">
      <ul>
        <li>
          {/* we just need to do "./"  to search the logo in public, public is special, we don't need to do "../" or"../../" to search the logo in public  */}
          <img src="./logo512.png" alt="" />{" "}
        </li>
        <li>
          <h1> REACT WORLD </h1>
        </li>
      </ul>
    </div>
  );
};

export default Logo;
