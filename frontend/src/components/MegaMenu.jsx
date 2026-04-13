// import React from 'react';
// import './MegaMenu.css';
// import { NavLink } from 'react-router-dom';

// const MegaMenu = () => {
//   return (
//     <div className='megamenu'>
//       <h1>Mock Tests CodersIndia Offers Free</h1>
//       <hr />
//       <div className="options flex flex-wrap justify-center">
//       <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/html.png" alt="HTML" />HTML
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/css.png" alt="CSS" />CSS
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/js.png" alt="JavaScript" />JavaScript
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/python.png" alt="Python" />Python
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/react.png" alt="React.js" />React.js
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/nodejs.png" alt="Node.js" />Node.js
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/mongodb.png" alt="MongoDB" />MongoDB
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/expressjs.png" alt="Express.js" />Express.js
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/numpy.png" alt="NumPy" />NumPy
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/pandas.png" alt="Pandas" />Pandas
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/mysql.png" alt="MySQL" />MySQL
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/jquery.png" alt="jQuery" />jQuery
//   </NavLink>
//   <NavLink to="/mock-test-python" className="option">
//     <img src="/images/languages/bs.png" alt="Bootstrap" />Bootstrap
//   </NavLink>
//       </div>
//     </div>
//   )
// }

// export default MegaMenu
import React, { useEffect, useState } from "react";
import "./MegaMenu.css";
import { NavLink } from "react-router-dom";

const MegaMenu = ({MegaMenuName}) => {
  const [mockTests, setMockTests] = useState([]);

  useEffect(() => {
    // Fetch data from the JSON file in the public folder
    fetch(`/LinkAndPaths/${MegaMenuName}.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setMockTests(data.megamenudata); // Store 'mockTest' array in the state
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  
  return (
    <div className="megamenu">
      <h1>Mock Tests CodersIndia Offers Free</h1>
      <hr />
      <div className="options flex flex-wrap justify-center">
        {mockTests.map((item) => (
          <NavLink to={item.path} className="option" key={item.id}>
            {item.iconPath ? (
              <img
                src={`/images/languages/${item.iconPath}.png`}
                alt={`${item.language} icon`}
              />
            ) : null}
            {item.language}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default MegaMenu;

