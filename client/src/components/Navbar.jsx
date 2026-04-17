import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand">
          Parth Patil
        </a>
        <nav>
          <div className="desktop-menu">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          {menuOpen && (
            <div className="mobile-menu">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="nav-link" onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
