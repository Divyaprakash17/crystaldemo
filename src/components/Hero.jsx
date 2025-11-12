import React from 'react'

export default function Hero(){
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1>CrystalGlow — Premium uPVC & WPC Solutions</h1>
          <p>High-quality profiles, windows, doors and pre-fab systems crafted for durability and style.</p>
          <div className="hero-cta">
            <a className="btn primary" href="#products">Our Products</a>
            <a className="btn ghost" href="#contact">Request Quote</a>
          </div>
        </div>
        <div className="hero-media">
          <div className="card-grid">
            <div className="card">uPVC Windows</div>
            <div className="card">WPC Doors</div>
            <div className="card">Ceilings & Partitions</div>
            <div className="card">Cabins & Prefab</div>
          </div>
        </div>
      </div>
    </section>
  )
}
