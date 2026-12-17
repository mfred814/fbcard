const Player = ({
  name = 'Unknown Player',
  team = 'Free Agent',
  nationality = 'Unknown',
  jerseyNumber = 0,
  age = 0,
  image = 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85',
  rating = 85,
  position = 'FW',
  accent = '#c9b273',
}) => (
  <article className="player-card" style={{ '--card-accent': accent }}>
    <div className="card-topline">
      <div className="player-rating"><strong>{rating}</strong><span>{position}</span></div>
      <div className="card-mark" aria-label="Ultimate team card">UT<span>✦</span></div>
    </div>
    <div className="player-image-wrap">
      <div className="image-halo" />
      <img className="player-image" src={image} alt={`${name} on the football pitch`} loading="lazy" />
      <span className="jersey-badge">#{jerseyNumber}</span>
    </div>
    <div className="player-info">
      <p className="player-kicker">ELITE PLAYER</p>
      <h2>{name}</h2>
      <p className="player-team">{team}</p>
      <div className="player-divider" />
      <div className="player-stats">
        <div><span>Nationality</span><strong>{nationality}</strong></div>
        <div><span>Age</span><strong>{age}</strong></div>
        <div><span>Number</span><strong>{jerseyNumber}</strong></div>
      </div>
    </div>
    <div className="card-shine" aria-hidden="true" />
  </article>
)

export default Player
