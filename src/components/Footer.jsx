import { Link } from 'react-router-dom';

const socialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/lgennero/" },
  { name: "Soundcloud", url: "https://soundcloud.com/user-602282531" },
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
        <span className="footer__copyright">&copy; 2026 GENNRO</span>
        <Link to="/press" className="footer__press">Press Kit</Link>
      </div>
    </footer>
  );
}
