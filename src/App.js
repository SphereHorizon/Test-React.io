// what are components :components are the building blocks of a React application. They allow you to split the UI into independent, reusable pieces, and think about each piece in isolation.
// to make a components, you need to make a file, where the first letter is capitalized ( majuscule )
// we type rsc => make a react functional component
import React from "react";
// after have install react-router-dom, we will import components from it : ( BrowserRouter, Routes, Route ) for the navigation beetween the differrent page
import { BrowserRouter, Routes, Route } from "react-router-dom"; // import librarys that will need to to a good navigation
import Home from "./pages/Home"; // import the different pages that will need in the project
import About from "./pages/About";
import "./style/Scss/index.scss"; // import the index.scss style which have all pages / componenets syles
import Blog from "./pages/Blog";
const App = () => {
  return (
    <BrowserRouter>
      {/* THE PROBLEM IS THAT FOR NAVIGATE BEETWEEN THE PAGES, THE USER NEED TO GO
      TO THE SEARCH BAR AND TYPE THE PATH OF THE PAGE, IT'S NOT PRACTICAL, SO WE
      WILL MAKE A NAVIGATION COMPONENT WITH LINKS TO NAVIGATE EASILY */}

      <Routes>
        <Route path="/" element={<Home />} />{" "}
        {/* path="/" = defined the home page,
        here Home get the path="/" so when the page will load, the Home
        component will be displayed. */}
        <Route path="/about" element={<About />} />{" "}
        {/* if the user type on the
        search bar "/about", the About Component will be displayed. */}
        <Route path="/blog" element={<Blog />} />{" "}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
