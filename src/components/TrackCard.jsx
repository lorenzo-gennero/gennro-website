export default function TrackCard({ label, title, url }) {
  return (
    <div className="track-card">
      <p className="track-card__label">{label}</p>
      <div className="track-card__body">
        <span className="track-card__title">{title}</span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="track-card__listen">
          ↗ Listen
        </a>
      </div>
    </div>
  );
}
