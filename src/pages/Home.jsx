import TourDates from "../components/TourDates";
import ArtistHero from "../components/ArtistHero";
import Footer from "../components/Footer";
import TrackCard from "../components/TrackCard";

export default function Home() {
  return (
    <div className="app">
      <div className="left-panel">
        <div className="site-header">
          <span className="site-header__name">GENNRO</span>
          <a href="mailto:booking@gennro.com" className="site-header__booking">
            Bookings → booking@gennro.com
          </a>
        </div>
        <TrackCard
          label="Latest Release"
          title="Missing Pink"
          url="https://soundcloud.com/user-602282531/missing-pink"
        />
        <TrackCard
          label="Latest Mix"
          title="Treasure Series — Vinyl Set"
          url="https://soundcloud.com/user-602282531/treasure-series-vinyl-set"
        />
        <TourDates />
        <div className="about-bio">
          <p className="about-bio__label">About</p>
          <p className="about-bio__text">
            GENNRO is a minimal house DJ based between Italy and Austria, delivering groove-driven, vinyl-focused sets.
          </p>
        </div>
        <TrackCard
          label="Private Demo"
          title="Available on Request"
          url="mailto:booking@gennro.com"
        />
        <a href="mailto:booking@gennro.com" className="booking-contact">
          Bookings → booking@gennro.com
        </a>
        <Footer />
      </div>
      <div className="right-panel">
        <ArtistHero />
      </div>
    </div>
  );
}
