// import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import logo from "../assets/nexer-logo.png";
// import "./Navbar.css";

// const Navbar = ({ setIsAuthenticated }) => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const logout = () => {
//   localStorage.removeItem("token");

//   if (setIsAuthenticated) {
//     setIsAuthenticated(false);
//   }

//   navigate("/login");
// };

//   const getPageTitle = () => {
//     switch (location.pathname) {
//       case "/dashboard":
//         return "Dashboard";
//       case "/reports":
//         return "Reports";
//       case "/history":
//         return "Presence History";
//       default:
//         return "Office Presence Tracking";
//     }
//   };

//   const currentDateTime = new Date().toLocaleString();

//   return (
//     <header className="navbar">
//       <div className="navbar-left">
//         <h2>{getPageTitle()}</h2>
//         <p>Monitor employee attendance and office presence in real time</p>
//         <small className="nav-time">{currentDateTime}</small>
//       </div>
//       import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import logo from "../assets/nexer-logo.png";
// import "./Navbar.css";

// const Navbar = ({ setIsAuthenticated }) => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const logout = () => {
//   localStorage.removeItem("token");

//   if (setIsAuthenticated) {
//     setIsAuthenticated(false);
//   }

//   navigate("/login");
// };

//   const getPageTitle = () => {
//     switch (location.pathname) {
//       case "/dashboard":
//         return "Dashboard";
//       case "/reports":
//         return "Reports";
//       case "/history":
//         return "Presence History";
//       default:
//         return "Office Presence Tracking";
//     }
//   };

//   const currentDateTime = new Date().toLocaleString();

//   return (
//     <header className="navbar">
//       <div className="navbar-left">
//         <h2>{getPageTitle()}</h2>
//         <p>Monitor employee attendance and office presence in real time</p>
//         <small className="nav-time">{currentDateTime}</small>
//       </div>

//       <nav className="navbar-menu">
//         <button
//           className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`}
//           onClick={() => navigate("/dashboard")}
//         >
//           Dashboard
//         </button>
//         <button
//           className={`nav-link ${location.pathname === "/reports" ? "active" : ""}`}
//           onClick={() => navigate("/reports")}
//         >
//           Reports
//         </button>
//         <button
//           className={`nav-link ${location.pathname === "/history" ? "active" : ""}`}
//           onClick={() => navigate("/history")}
//         >
//           History
//         </button>
//       </nav>

//       <div className="navbar-right">
//         <img src={logo} alt="Nexer" className="nav-logo" />
//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

//       <nav className="navbar-menu">
//         <button
//           className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`}
//           onClick={() => navigate("/dashboard")}
//         >
//           Dashboard
//         </button>
//         <button
//           className={`nav-link ${location.pathname === "/reports" ? "active" : ""}`}
//           onClick={() => navigate("/reports")}
//         >
//           Reports
//         </button>
//         <button
//           className={`nav-link ${location.pathname === "/history" ? "active" : ""}`}
//           onClick={() => navigate("/history")}
//         >
//           History
//         </button>
//       </nav>

//       <div className="navbar-right">
//         <img src={logo} alt="Nexer" className="nav-logo" />
//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </div>
//     </header>
//   );
// };

// export default Navbar;
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/nexer-logo.png";
import "./Navbar.css";

const Navbar = ({ setIsAuthenticated, onDownloadPDF }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    if (setIsAuthenticated) {
      setIsAuthenticated(false);
    }
    navigate("/login");
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/dashboard":
        return "Dashboard";
      case "/reports":
        return "Reports";
      case "/history":
        return "Presence History";
      default:
        return "Office Presence Tracking";
    }
  };

  const currentDateTime = new Date().toLocaleString();

  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>{getPageTitle()}</h2>
        <p>Monitor employee attendance and office presence in real time</p>
        <small className="nav-time">{currentDateTime}</small>
      </div>

      <nav className="navbar-menu">

        {/* ✅ DOWNLOAD BUTTON */}
        <button
          className="nav-link download-btn"
          onClick={() => onDownloadPDF && onDownloadPDF()}
        >
         Dashboard Download
        </button>

        <button
          className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

        <button
          className={`nav-link ${location.pathname === "/reports" ? "active" : ""}`}
          onClick={() => navigate("/reports")}
        >
          Reports
        </button>

        <button
          className={`nav-link ${location.pathname === "/history" ? "active" : ""}`}
          onClick={() => navigate("/history")}
        >
          History
        </button>

      </nav>

      <div className="navbar-right">
        <img src={logo} alt="Nexer" className="nav-logo" />
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

    </header>
  );
};

export default Navbar;