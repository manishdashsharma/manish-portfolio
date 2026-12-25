import { email, socialLinks } from '../data/social';

interface FooterProps {
  isAttached?: boolean;
}

const Footer = ({ isAttached = false }: FooterProps) => (
  <footer className={`bg-deep text-white page-gutter ${isAttached ? 'pb-7 text-sm' : 'panel-top py-8 text-sm'}`}>
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
      <p className="font-semibold">
        &copy; {new Date().getFullYear()} Manish Dash Sharma
      </p>
      {!isAttached && (
        <ul className="flex flex-wrap gap-x-6 font-bold">
          <li>
            <a href={`mailto:${email}`} className="nav-link">
              Email
            </a>
          </li>
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  </footer>
);

export default Footer;
