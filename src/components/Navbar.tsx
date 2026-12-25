import { Link } from 'react-router-dom';

const navLinks = [
  { name: 'Work', to: '/work' },
  { name: 'Skills', to: '/#skills' },
  { name: 'Blog', to: '/blogs' },
  { name: 'About', to: '/#about' },
  { name: 'Contact', to: '/#contact' },
];

const Navbar = () => (
  <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-0 py-3">
    <Link to="/" className="font-display text-2xl py-1.5 transition-transform hover:-rotate-3">
      Manish
    </Link>
    <nav aria-label="Main">
      <ul className="flex flex-wrap gap-x-5 sm:gap-x-6 text-[15px] font-bold">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link to={link.to} className="nav-link">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Navbar;
