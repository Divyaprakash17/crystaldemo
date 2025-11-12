import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact Us</h2>
        <p className="lead">Have a project? Tell us about it and we'll get back within 24 hours.</p>
        <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('Thanks — enquiry sent (demo)')}}>
          <input placeholder="Name" required />
          <input placeholder="Email" type="email" required />
          <input placeholder="Phone" />
          <textarea placeholder="Message" rows="4" required />
          <button className="btn primary">Send Enquiry</button>
        </form>
      </div>
    </section>
  )
}
