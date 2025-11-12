import React from 'react'

const items = [
  {title: 'Sliding Windows', desc: 'Smooth, weatherproof sliding systems.', img: '/images/EleganceW-Horizontal_sliding-Front.jpg'},
  {title: 'Casement Windows', desc: 'Elegant outward-opening windows.', img: '/images/images_1.jpg'},
  {title: 'WPC Doors', desc: 'Durable, low-maintenance doors.', img: '/images/images_2.jpg'},
  {title: 'Prefab Cabins', desc: 'Rapid-deploy site cabins and offices.', img: '/images/images_cabins.jpg'}
]

export default function Products(){
  return (
    <section id="products" className="products">
      <div className="container">
        <h2>Our Products</h2>
        <p className="lead">A selection of solutions crafted for residences and commercial projects.</p>
        <div className="grid">
          {items.map((it, idx) => (
            <article className="product-card" key={idx}>
              <div className="thumb">
                <img src={it.img} alt={it.title} loading="lazy" />
              </div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <a className="link" href="#contact">Enquire</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
