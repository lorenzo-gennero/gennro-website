import tourDates from "../data/tourDates";

export default function TourDates() {
  return (
    <div className="tour-dates">
      <p className="tour-dates__label">Selected Clubs & Events</p>
      <ul className="tour-dates__list">
        {tourDates.map((show, i) => (
          <li key={i} className="tour-dates__item">
            {show.date && <span className="tour-dates__date">{show.date}</span>}
            <div className="tour-dates__headline">
              <span className="tour-dates__venue">{show.venue}</span>
              <span className="tour-dates__sep"> — </span>
              <span className="tour-dates__city">{show.city}</span>
            </div>
            {show.notes && show.notes.map((note, j) => (
              <span key={j} className="tour-dates__note">{note}</span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
