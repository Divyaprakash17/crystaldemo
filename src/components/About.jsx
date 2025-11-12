import React from 'react'

export default function About(){
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-media">
          <img src="/images/company.jpg" alt="CrystalGlow company" />
        </div>

        <div className="about-content">
          <h2>About CrystalGlow</h2>
          <p className="lead">We design and manufacture sustainable, high-performance building components — from energy-efficient windows and doors to modular prefab solutions that accelerate construction without compromising quality.</p>

          <div className="about-stats">
            <div className="stat">
              <div className="num">25+</div>
              <div className="label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="num">1,200+</div>
              <div className="label">Projects Delivered</div>
            </div>
            <div className="stat">
              <div className="num">50+</div>
              <div className="label">Custom Profiles</div>
            </div>
          </div>

          <p>Our team combines modern manufacturing, strict quality control and client-focused engineering to deliver solutions that last. We partner with architects, developers and homeowners to create beautiful, low-maintenance built environments.</p>

          {/* CTAs removed as requested */}
        </div>
      </div>
    </section>
  )
}
