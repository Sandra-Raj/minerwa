import { useLocation, NavLink } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import '../App.css';

function Header() {
  const location = useLocation();
  const navRefs = useRef([]);
  const [indicatorStyle, setIndicatorStyle] = useState({});

  useEffect(() => {
    const index = navRefs.current.findIndex(ref => ref?.dataset?.path === location.pathname);
    if (index !== -1 && navRefs.current[index]) {
      const el = navRefs.current[index];
      const rect = el.getBoundingClientRect();
      const parentRect = el.parentNode.getBoundingClientRect();
      setIndicatorStyle({
        width: rect.width + 'px',
        left: rect.left - parentRect.left + 'px',
      });
    }
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/accessories', label: 'Aluminium Accessories' },
    { path: '/glass', label: 'Glass' },
    { path: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo"></div>
        {navLinks.map((link, index) => (
          <div
            key={index}
            ref={(el) => (navRefs.current[index] = el)}
            data-path={link.path}
            className="nav-item-wrapper"
          >
            <NavLink
              to={link.path}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          </div>
        ))}
        <span className="nav-indicator" style={indicatorStyle}></span>
      </div>
    </nav>
  );
}

export default Header;
