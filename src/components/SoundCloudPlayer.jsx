export default function SoundCloudPlayer() {
  return (
    <div className="soundcloud-player">
      <p className="soundcloud-player__label">Latest Mix</p>
      <div className="soundcloud-player__clip">
        <iframe
          width="100%"
          height="166"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/user-602282531/treasure-series-vinyl-set&color=%23c4a35a&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false"
        />
      </div>
    </div>
  );
}
