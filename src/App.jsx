import './App.css'

function App() {
  return (
    <div className="container">
      <div className="glow-effect"></div>
      <div className="content">
        <h1 className="title">
          <span className="hello">Hello</span>
          <span className="world">World</span>
        </h1>
        <p className="subtitle">Deployed with Portainer on TCGET</p>
        <div className="tech-stack">
          <span className="tech-badge">React</span>
          <span className="tech-badge">Vite</span>
          <span className="tech-badge">Docker</span>
        </div>
      </div>
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  )
}

export default App
