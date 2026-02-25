import { Link } from 'react-router-dom';

const socialLinks = [
  { name: "Instagram", url: "#" },
  { name: "Bandcamp", url: "#" },
  { name: "Soundcloud", url: "#" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__socials">
        {socialLinks.map((link) => (
          <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">
            {link.name}
          </a>
        ))}
      </div>
      <div className="footer__bottom">
        <div className="footer__copyright">&copy; 2026 GENNRO</div>
        <Link to="/press" className="footer__press">↗ Press Kit</Link>
      </div>
    </footer>
  );
}
