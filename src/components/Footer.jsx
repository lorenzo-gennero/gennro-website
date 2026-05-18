import { Link } from 'react-router-dom';

const socialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/lgennero/" },
  { name: "Soundcloud", url: "https://soundcloud.com/gennrodj" },
  { name: "Bandcamp", url: "#" },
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
        <Link to="/press" className="footer__press">Press Kit</Link>
      </div>
    </footer>
  );
}
