import { NavLink } from "react-router-dom";
import "../../src/App.css";
import { useState, useContext } from "react";
import { InputContext } from "../Context/InputContext";
import MegaMenu from "./MegaMenu";

const Navbar = () => {
  // State to handle the visibility of the dropdown
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible); // Toggle dropdown visibility
  };

  const handleMouseEnter = () => {
    setIsDropdownVisible(true); // Show dropdown on hover
  };

  const handleMouseLeave = () => {
    setIsDropdownVisible(false); // Hide dropdown when mouse leaves
  };
  const { inputValue } = useContext(InputContext);
  return (
    <header id="navbar" className="h-16  flex items-center shadow-sm ">
      <nav className="flex justify-between items-center w-9/12 mx-auto">
        <a href="/" className="text-zinc-800 font-bold uppercase">
          <img
            id="codersIndia-logo"
            style={{ height: "170px" }}
            src="/images/white-back-logo.png"
            alt="logo"
          />
        </a>
        <div className="space-x-5 flex items-center">
          <ul className="space-x-5 sm:flex hidden">
            <li
              className="hover:text-[#004AAD] nav-item"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <a href="/">Mock Test</a>
              {isDropdownVisible && (
                // <ul className="dropdown-content">
                //   <NavLink className="dropdown-item" to="/mock-test-python">
                //     Python
                //   </NavLink>
                //   {/* <NavLink className="dropdown-item" to="/">HTML</NavLink>
                //             <NavLink className="dropdown-item" to="/">HTML</NavLink>
                //             <NavLink className="dropdown-item" to="/">HTML</NavLink>
                //             <NavLink className="dropdown-item" to="/">HTML</NavLink> */}
                // </ul>

                <MegaMenu MegaMenuName= "MockTestMegaMenu"/>
              )}
            </li>
            <li
              className="hover:text-[#004AAD] nav-item"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <a href="/">Tutorials</a>
              {/* {isDropdownVisible && <MegaMenu />} */}
            </li>
            <li className="hover:text-[#004AAD] nav-item">
              <a href="/">Jobs</a>
            </li>
            <li className="hover:text-[#004AAD] nav-item">
              <a href="/">Internship</a>
            </li>
            <li
              className="hover:text-[#004AAD] nav-item"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <a href="/">Interview Q.</a>
              {/* {isDropdownVisible && <MegaMenu />} */}
            </li>
            <li
              className="hover:text-[#004AAD] nav-item"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <a href="/">Practice Q.</a>
              {/* {isDropdownVisible && <MegaMenu MegaMenuName="PrecticeQMegaMenu" />} */}
            </li>
            <li className="hover:text-[#004AAD] nav-item">
              <a href="/">E-Certification</a>
            </li>
          </ul>
          <button className="username ">
            {inputValue}
          </button>
        </div>
      </nav>
      {/* font-metdium px-5 py-1 border border-[#004AAD] rounded text-[#004AAD] */}
    </header>
  );
};

export default Navbar;
