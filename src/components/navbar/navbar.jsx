import React, { useEffect, useState } from "react";
import appLogo from "../../assets/images/appLogo.png";
import userImg from "../../assets/images/userImg.jpg";
import "./navbar.scss";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar">
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className="nav-center">
        <img src={appLogo} alt="logo" className="logo-img" />
      </div>

      <div className="nav-right">

        <div className="desktop-menu">
          <span>Learn More</span>
          <span>List your Car</span>
          <span>Inbox</span>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <span onClick={() => setMenuOpen(false)}>Learn More</span>
            <span onClick={() => setMenuOpen(false)}>List your Car</span>
            <span onClick={() => setMenuOpen(false)}>Inbox</span>
          </div>
        )}

        <img src={userImg} alt="user" className="user-img" />
      </div>
    </nav>
  );
}

export default Navbar;
