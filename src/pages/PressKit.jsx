import { Link } from 'react-router-dom';

const photos = [
  { label: "Press Photo 01", file: "/press/gennro-press-01.jpg" },
  { label: "Press Photo 02", file: "/press/gennro-press-02.jpg" },
  { label: "Press Photo 03", file: "/press/gennro-press-03.jpg" },
];

export default function PressKit() {
  return (
    <div className="press-page">
      <div className="press-inner">

        <Link to="/" className="press-back">← Back</Link>

        <header className="press-header">
          <p className="press-eyebrow">Press / Media Kit</p>
          <h1 className="press-name">GENNRO</h1>
        </header>

        {/* BIO */}
        <section className="press-section">
          <p className="press-section__label">Biography — 30 Words</p>
          <p className="press-bio">
            GENNRO is an Italian DJ and producer rooted in deep house and electronica.
            His sets move between vinyl warmth and modern texture, building emotional
            landscapes on dancefloors across Europe.
          </p>
        </section>

        <section className="press-section">
          <p className="press-section__label">Biography — 100 Words</p>
          <p className="press-bio">
            GENNRO is a DJ and producer based in Turin, Italy. His work sits at the
            intersection of deep house, ambient electronica, and leftfield club music —
            favouring warmth over aggression, intention over impact. A dedicated vinyl
            collector, his sets are built on feel: slow builds, patient transitions, and
            the kind of musical honesty that holds a room without demanding it. He has
            performed at venues across Italy and Austria, and continues to develop a
            distinct sound that bridges the analogue and the digital. His debut releases
            are available on SoundCloud.
          </p>
        </section>

        {/* PHOTOS */}
        <section className="press-section">
          <p className="press-section__label">Press Photos — High Resolution</p>
          <p className="press-note">
            Photos are free to use for editorial and promotional purposes.
            Credit: GENNRO
          </p>
          <div className="press-photos">
            {photos.map((photo) => (
              <a
                key={photo.label}
                href={photo.file}
                download
                className="press-photo-card"
              >
                <div className="press-photo-card__img" style={{ backgroundImage: `url(${photo.file})` }} />
                <span className="press-photo-card__label">{photo.label}</span>
                <span className="press-photo-card__dl">↓ Download</span>
              </a>
            ))}
          </div>
        </section>

        {/* TECH RIDER */}
        <section className="press-section">
          <p className="press-section__label">Technical Rider</p>
          <div className="press-rider">
            <div className="press-rider__details">
              <div className="press-rider__item">
                <span className="press-rider__key">Format</span>
                <span className="press-rider__val">DJ Set — Vinyl / Digital Hybrid</span>
              </div>
              <div className="press-rider__item">
                <span className="press-rider__key">Setup</span>
                <span className="press-rider__val">2× Pioneer CDJ-2000NXS2 or equivalent + DJM-900NXS2</span>
              </div>
              <div className="press-rider__item">
                <span className="press-rider__key">Vinyl</span>
                <span className="press-rider__val">2× Technics SL-1200 MK2 or equivalent (if available)</span>
              </div>
              <div className="press-rider__item">
                <span className="press-rider__key">Monitor</span>
                <span className="press-rider__val">DJ booth monitor required</span>
              </div>
              <div className="press-rider__item">
                <span className="press-rider__key">Duration</span>
                <span className="press-rider__val">2–4 hours</span>
              </div>
            </div>
            <a href="/press/gennro-tech-rider.pdf" download className="press-dl-btn">
              ↓ Download PDF Rider
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="press-section">
          <p className="press-section__label">Booking & Press Contact</p>
          <a href="mailto:booking@gennro.com" className="press-email">
            booking@gennro.com
          </a>
        </section>

        <footer className="press-footer">
          <Link to="/" className="press-back">← gennro.com</Link>
          <span className="press-footer__copy">© 2026 GENNRO</span>
        </footer>

      </div>
    </div>
  );
}
