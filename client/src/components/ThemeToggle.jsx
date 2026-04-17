import { FiMoon, FiSun } from 'react-icons/fi';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="button"
      style={{ position: 'fixed', right: '1.5rem', top: '1.5rem', zIndex: 60, padding: '0.85rem', width: '52px', height: '52px' }}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
};

export default ThemeToggle;
