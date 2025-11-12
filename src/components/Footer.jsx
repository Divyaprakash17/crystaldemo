import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} CrystalGlow</div>
        <div className="social"> 
          <a href="#">Facebook</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
