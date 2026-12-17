import PlayersList from './PlayersList.jsx'
import './App.css'

function App() {
  return (
    <main className="stadium-page">
      <div className="stadium-lights" aria-hidden="true" />
      <nav className="topbar container-fluid">
        <a className="brand" href="#top" aria-label="Football Club home"><span className="brand-icon">FC</span><span>FOOTBALL<span className="brand-muted"> / CLUB</span></span></a>
        <span className="season-tag"><span className="live-dot" /> SEASON 25 / 26</span>
      </nav>
      <section className="collection container" id="top">
        <header className="collection-heading">
          <p className="eyebrow"><span /> THE ULTIMATE XI <span /></p>
          <h1>FIFA PLAYER <span>COLLECTION</span></h1>
          <p className="intro">Legends of the game. Icons of the pitch. Meet the players who make every moment unforgettable.</p>
          <div className="collection-meta"><span><strong>04</strong> PLAYERS</span><i /> <span>GLOBAL ALL-STARS</span></div>
        </header>
        <PlayersList />
        <footer className="page-footer"><span>THE BEAUTIFUL GAME, IMMORTALIZED.</span><span>EST. 2025 <b>✦</b></span></footer>
      </section>
    </main>
  )
}

export default App
